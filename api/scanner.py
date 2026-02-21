import logging

import pyvo as vo # type: ignore[import-untyped]
import pandas as pd
import numpy as np

from server_types import PlanetQuery, GalacticCoord

base_url = "https://exoplanetarchive.ipac.caltech.edu/TAP"
service = vo.dal.TAPService(base_url)

logger = logging.getLogger(__name__)

PSC_TO_LY = 3.26156
K_TO_C = -273.15
EARTH_MASS = 5.972e+24
EARTH_RADIUS = 6371
G = 6.6743e-11      # This is the gravitational constant, whatever that is

def galactic_to_cartesian(l, b, d):
    x = d * np.cos(b) * np.cos(l)
    y = d * np.cos(b) * np.sin(l)
    z = d * np.sin(b)
    return x, y, z

def galactic_distance(source: GalacticCoord, dest: GalacticCoord) -> float:
    """Compute the galactic distance between two celestial objects in lightyears."""
    x_s, y_s, z_s = galactic_to_cartesian(source.glon, source.glat, source.sy_dist)
    x_d, y_d, z_d = galactic_to_cartesian(dest.glon, dest.glat, dest.sy_dist)
    d = np.sqrt((x_s - x_d)**2 + (y_s - y_d)**2 + (z_s - z_d)**2)
    return d * PSC_TO_LY

def get_gravity(planet):
    M = planet["pl_masse"] * EARTH_MASS
    R = planet["pl_rade"] * EARTH_RADIUS
    return (M * G) / R**2 

def get_planets(query : PlanetQuery | None = None) -> pd.DataFrame | None:
    """
    Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum
    value for that parameter, and it is inclusive.

    :param str pl_name: The name of the exoplanet.
    :param str hostname: The name of the host stellar system.
    :param tuple sy_snum: The number of stars in the system.
    :param tuple sy_pnum: The number of planets in the system.
    :param int cb_flag: A flag that indicates if the planet orbits a binary system.
    :param tuple pl_orbper: Time the planet takes to make a complete orbit of the host system in days.
    :param tuple pl_rade: Length of the line segment from the centre of the planet to its surface, measured in units of radius of the Earth.
    :param tuple pl_masse: The amount of matter in the planet measured in units of Earth masses.
    :param tuple pl_eqt: The equiblibrium temperature of the planet as modeled by a black body heated only by its host star, given in Kelvins.
    :param str st_spectype: Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.
    :param tuple st_age: The age of the host star, given in Giga years.
    """
    conditions = []            
                                                                                                                                                                 
    for key, value in query.model_dump(exclude_none=True).items() if query else {}:
          if isinstance(value, str):
              conditions.append(f"{key} = '{value}'")
          elif isinstance(value, tuple):
              conditions.append(f"{key} BETWEEN {value[0]} AND {value[1]}")
          elif isinstance(value, int):
              conditions.append(f"{key} = {value}")

    columns = "pl_name, hostname, pl_letter, discoverymethod, disc_year, disc_facility," \
    "pl_rade, pl_masse, pl_dens, pl_eqt, pl_orbper, pl_orbsmax, pl_orbeccen, pl_orbincl" \
    "st_teff, st_rad, st_mass, st_age, st_spectype, st_lum" \
    "sy_snum, sy_pnum, sy_dist, glat, glon, ra, dec" \
    "cb_flag"
    if len(conditions) == 0:
        query_str = f"""
        SELECT
            TOP 10 {columns}
        FROM
            pscomppars
        """
    else:
        conditions = " AND ".join(conditions)
        query_str = f"""
        SELECT
            {columns}
        FROM
            pscomppars
        WHERE
            {conditions}
        """
    results = service.search(query_str) # type: ignore[call-arg]
    table = results.to_table()
    df = table.to_pandas()
    logger.info(table)
    df["gravity"] = df.apply(get_gravity, axis=1)
    return df
