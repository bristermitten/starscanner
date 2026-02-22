from functools import lru_cache
import hashlib
import json
import logging
import sqlite3
import random
import pandas as pd
import numpy as np

from server_types import Planet, PlanetQuery, GalacticCoord


logger = logging.getLogger(__name__)

PSC_TO_LY = 3.26156
K_TO_C = -273.15
EARTH_MASS = 5.972e24
EARTH_RADIUS = 6371
G = 6.6743e-11  # This is the gravitational constant, whatever that is

COLUMNS = "pl_name, hostname, pl_letter, discoverymethod, disc_year, disc_facility, pl_rade, pl_masse, pl_dens, pl_eqt, pl_orbper, pl_orbsmax, pl_orbeccen, pl_orbincl, st_teff, st_rad, st_mass, st_age, st_spectype, st_lum, sy_snum, sy_pnum, sy_dist, glat, glon, ra, dec, cb_flag"


def galactic_to_cartesian(long, lat, sy_dist):
    x = sy_dist * np.cos(lat) * np.cos(long)
    y = sy_dist * np.cos(lat) * np.sin(long)
    z = sy_dist * np.sin(lat)
    return x, y, z


def galactic_distance(source: GalacticCoord, dest: GalacticCoord) -> float:
    """Compute the galactic distance between two celestial objects in lightyears."""
    x_s, y_s, z_s = galactic_to_cartesian(source.glon, source.glat, source.sy_dist)
    x_d, y_d, z_d = galactic_to_cartesian(dest.glon, dest.glat, dest.sy_dist)
    d = np.sqrt((x_s - x_d) ** 2 + (y_s - y_d) ** 2 + (z_s - z_d) ** 2)
    return d * PSC_TO_LY


def get_gravity(planet):
    M = planet["pl_masse"] * EARTH_MASS
    R = planet["pl_rade"] * EARTH_RADIUS
    return (M * G) / R**2


def explain_planet(features: Planet) -> str:
    """Build an interesting, human-readable explanation from planet features."""

    pl_name = features.pl_name or "This world"
    hostname = features.hostname or ""
    pl_orbper = features.pl_orbper
    pl_rade = features.pl_rade
    pl_masse = features.pl_masse
    pl_eqt = features.pl_eqt
    sy_dist = features.sy_dist
    gravity = features.gravity
    if (
        gravity is None
        and pl_masse is not None
        and pl_rade is not None
        and pl_rade != 0
    ):
        gravity = get_gravity({"pl_masse": pl_masse, "pl_rade": pl_rade})

    if pl_eqt is None:
        climate = "to feel like an adventurer, pioneering the exploration of untapped lands - climate wise, we mean. The enviroment of this planet is shrouded in mystery, and information about it is quite difficult to come by. Perfect if you like a surprise!"
    elif pl_eqt < 180:
        climate = "for a deep-frozen world that Antarctica doesn't hold a candle to - think thick scales of frost and ice smothering the surface."
    elif pl_eqt < 260:
        climate = "a cold world that may resemble an extreme winter planet - think an intense Siberian-like tundra biome."
    elif pl_eqt < 330:
        climate = "in a temperate range (at least by equilibrium-temperature standards). Make Amazonian jungles and rainforest on Earth a distant memory (it's certainly going that way)!"
    elif pl_eqt < 700:
        climate = " to step into a planet that will knock the cold, dreary barren Earth-blues right out of you - this planet is red-hot!"
    else:
        climate = "a truly scorching experience : mind, body and soul! Hot yoga will have nothing on you after visiting this planet, and  of course,all of your friends will be incredibly jealous of your deeply embdedded..'tan'."

    if pl_rade is None:
        size_class = "unknown-size"
    elif pl_rade < 0.8:
        size_class = f"{random.choice(["cute ","adorable ","miniature(relatively) ",])}sub-Earth"
    elif pl_rade < 1.25:
        size_class = f"{random.choice(["familiar ","homely ","great for kids "])}Earth-sized"
    elif pl_rade < 2.0:
        size_class = f"{random.choice(["spine chilling ","colossal ","gigantic "])}super-Earth"
    elif pl_rade < 6.0:
        size_class = f"{random.choice(["impressive ","bold ","beckoning ", "gargantuan"])} Neptune-like"
    else:
        size_class = f"{random.choice(["billowing ","beautiful ","majestic "])}gas giant"

    if pl_orbper is None:
        orbit_desc = "its orbital period is unknown - perhaps bring a stop-watch?"
    elif pl_orbper < 10:
        orbit_desc = f"it races around its star in just {pl_orbper:.1f} days. Ideal for those who need a (emphasis on little) little break from their normal.."
    elif pl_orbper < 100:
        orbit_desc = f"it completes a year in {pl_orbper:.1f} days"
    elif pl_orbper < 400:
        orbit_desc = f"The time difference between this planet and Earth shouldn't cause you shuttle-lag - this planet completes a year in {pl_orbper:.1f} days. "
    else:
        orbit_desc = f"its long year lasts about {pl_orbper:.1f} days. You might want to start preparing holiday leave now if you'd like a week-long getaway to this stunning location."

    details = []
    if pl_rade is not None:
        details.append(f"The radius of this planet is {pl_rade:.2f} R⊕. You might like to take this into account when planning hikes from one side of the planet to another.")
    if pl_masse is not None:
        details.append(f"The mass of this planet is {pl_masse:.2f} M⊕")
    if gravity is not None:
        details.append(f"It is important to consider surface gravity levels depending on how light you'd like your holiday to feel. This planet's surface gravity is {gravity:.2f} m/s²")
    if pl_eqt is not None:
        details.append(
            f"This planet has an equilibirum temperature of {pl_eqt:.1f} K ({pl_eqt + K_TO_C:.1f} °C) Consider whether you'll need a radiation shielf, sunscreen or a thick furry parka on this trip."
        )
    if sy_dist is not None:
        details.append(f"This planet is a distance {sy_dist * PSC_TO_LY:.1f} ly from Earth. Though the journey may be long, every second is worth getting to explore its extraterrestrial wonders!")

    host_text = f", which  spends its time dutifully orbiting {hostname}" if hostname else "orbiting its host star"
    details_text = (
        "\n ".join(details) if details else "Unfortunately, there are no detailed physical measurements yet."
    )

    return (
        f"{pl_name} is a {size_class} exoplanet {host_text}. This planet has many beautiful landscapes to witness - an experience to die for! (We at Starscanner are not responsible for oxygen tanks randomly depleting) "
        f"\nBased on current data, {orbit_desc}. Prepare yourself  {climate}. "
        f"Important information for prospective travellers:\n{details_text}"
    )


def _query_to_cache_key(query: PlanetQuery) -> str:
    """Convert PlanetQuery to a hashable cache key."""
    dump = query.model_dump(exclude_none=True, exclude={"gravity"})
    return hashlib.md5(json.dumps(dump, sort_keys=True).encode()).hexdigest()


def get_planets(query: PlanetQuery = PlanetQuery()) -> list[Planet]:
    """
    Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum
    value for that parameter, and it is inclusive.
    """
    cache_key = _query_to_cache_key(query)

    if not hasattr(get_planets, "_cache"):
        logger.info("Initializing planet cache")
        get_planets._cache = {}

    if cache_key in get_planets._cache:
        logger.info("Cache hit for query: %s", query.model_dump(exclude_none=True))
        return get_planets._cache[cache_key]
    logger.info("Cache miss for query: %s", query.model_dump(exclude_none=True))

    conditions = []

    dump_kwargs = {"exclude_none": True, "exclude": {"gravity"}}
    for key, value in query.model_dump(**dump_kwargs).items() if query else {}:
        if isinstance(value, str):
            conditions.append(f"{key} = '{value}'")
        elif isinstance(value, tuple):
            conditions.append(f"{key} BETWEEN {value[0]} AND {value[1]}")
        elif isinstance(value, int):
            conditions.append(f"{key} = {value}")

    if query and query.gravity is not None:
        g_min, g_max = query.gravity
        conditions.append(
            f"(9.807 * pl_masse / (pl_rade * pl_rade)) BETWEEN {g_min} AND {g_max}"
        )

    where_clause = f"WHERE {' AND '.join(conditions)}" if conditions else ""

    query_str = f"""
        SELECT 
            {COLUMNS}, 
            (9.807 * pl_masse / (pl_rade * pl_rade)) as gravity
        FROM 
            exoplanets 
        {where_clause}
    """
    with sqlite3.connect("planets.db") as conn:
        conn.row_factory = sqlite3.Row
        cursor = conn.execute(query_str)
        result = [Planet(**dict(row)) for row in cursor.fetchall()]
        get_planets._cache[cache_key] = result
        return result


def get_planet_description(query: PlanetQuery | None = None) -> str:
    """Fetch planets from the archive and explain the first match."""
    planet_info = get_planets(query or PlanetQuery())
    if not planet_info:
        return "No matching planets found for the provided features."
    return explain_planet(planet_info[0])
