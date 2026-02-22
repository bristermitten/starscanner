from pydantic import BaseModel, ConfigDict, Field
from pydantic.json_schema import SkipJsonSchema

OptNone = SkipJsonSchema[None]


class PlanetQuery(BaseModel):
    """Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum value for that parameter, and it is inclusive."""

    hostname: str | OptNone = Field(
        default=None, description="Name of the host stellar system"
    )
    pl_name: str | OptNone = Field(default=None, description="Name of the exoplanet")
    pl_rade: tuple[float, float] | OptNone = Field(
        default=None,
        description="Length of the line segment from the centre of the planet to its surface, measured in units of radius of the Earth.",
    )
    pl_masse: tuple[float, float] | OptNone = Field(
        default=None,
        description="The amount of matter in the planet measured in units of Earth masses.",
    )
    pl_eqt: tuple[float, float] | OptNone = Field(
        default=None,
        description="The equilibrium temperature of the planet as modeled by a black body heated only by its host star, given in Kelvins.",
    )
    sy_snum: tuple[float, float] | OptNone = Field(
        default=None, description="Number of stars in the system range"
    )
    sy_pnum: tuple[float, float] | OptNone = Field(
        default=None, description="Number of planets in the system range"
    )
    sy_mnum: tuple[float, float] | OptNone = Field(
        default=None, description="Number of moons in the system range"
    )
    st_spectype: str | OptNone = Field(
        default=None,
        description="Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.",
    )
    st_age: tuple[float, float] | OptNone = Field(
        default=None, description="The age of the host star, given in Giga years."
    )
    cb_flag: int | OptNone = Field(
        default=None,
        description="A flag that indicates if the planet orbits a binary system.",
    )

    gravity: tuple[float, float] | OptNone = Field(
        default=None,
        description="The gravitational field strength on the planet's surface in m/s^2.",
    )
    pl_orbeccen: tuple[float, float] | OptNone = Field(
        default=None, description="The eccentricity of the planet's orbit."
    )


class Planet(BaseModel):
    """An exoplanet and its key physical and positional properties."""

    model_config = ConfigDict(extra="forbid")
    pl_name: str | None = Field(None, description="Name of the exoplanet")
    hostname: str | None = Field(None, description="Name of the host stellar system")
    pl_orbper: float | None = Field(None, description="Orbital period in days")
    pl_rade: float | None = Field(None, description="Planet radius in Earth radii")
    pl_masse: float | None = Field(None, description="Planet mass in Earth masses")
    pl_eqt: float | None = Field(None, description="Equilibrium temperature in Kelvins")
    glat: float | None = Field(None, description="Galactic latitude in degrees")
    glon: float | None = Field(None, description="Galactic longitude in degrees")
    sy_dist: float | None = Field(None, description="Distance from the Sun in parsecs")
    gravity: float | None = Field(
        None,
        description="Gravitational field strength on the planet's surface in m/s^2",
    )
    pl_orbeccen: float | None = Field(
        default=None, description="The eccentricity of the planet's orbit."
    )

    cb_flag: int | None = Field(
        default=None,
        description="A flag that indicates if the planet orbits a binary system. If 1, the planet orbits a binary system; if 0, it does not.",
    )

    dec: float | None = Field(
        default=None,
        description="Declination of the planet in degrees. This is used for computing galactic coordinates and distances between planets.",
    )
    pl_letter: str | None = Field(
        default=None,
        description="The letter assigned to the planet in its system, where 'b' is the first planet discovered, 'c' the second, and so on.",
    )

    discoverymethod: str | None = Field(
        default=None,
        description="The method by which the planet was discovered, such as 'Transit', 'Radial Velocity', etc.",
    )
    ra: float | None = Field(
        default=None,
        description="Right ascension of the planet in degrees. This is used for computing galactic coordinates and distances between planets.",
    )
    sy_pnum: int | None = Field(
        default=None, description="The number of planets in the system"
    )

    st_lum: float | None = Field(
        default=None,
        description="The luminosity of the host star in units of solar luminosity.",
    )

    sy_snum: int | None = Field(
        default=None,
        description="The number of stars in the system.",
    )

    st_spectype: str | None = Field(
        default=None,
        description="The spectral type of the host star.",
    )

    st_age: float | None = Field(
        default=None,
        description="The age of the host star in Giga years.",
    )

    st_mass: float | None = Field(
        default=None,
        description="The mass of the host star in units of solar masses.",
    )

    st_rad: float | None = Field(
        default=None,
        description="The radius of the host star in units of solar radii.",
    )

    st_teff: float | None = Field(
        default=None,
        description="The effective temperature of the host star in Kelvins.",
    )

    pl_orbincl: float | None = Field(
        default=None,
        description="The inclination of the planet's orbit in degrees.",
    )

    pl_orbsmax: float | None = Field(
        default=None,
        description="The semi-major axis of the planet's orbit in Astronomical Units (AU).",
    )

    pl_dens: float | None = Field(
        default=None, description="The density of the planet in g/cm^3."
    )

    disc_facility: str | None = Field(
        default=None, description="The facility where the planet was discovered."
    )

    disc_year: int | None = Field(
        default=None, description="The year the planet was discovered."
    )


class StarQuery(BaseModel):
    """Returns all stars that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum value for that parameter, and it is inclusive."""

    hostname: str | OptNone = Field(
        default=None, description="Name of the host stellar system"
    )
    st_spectype: str | OptNone = Field(
        default=None,
        description="Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.",
    )
    st_teff: tuple[float, float] | OptNone = Field(
        default=None,
        description="The effective temperature of the star in Kelvins.",
    )
    st_mass: tuple[float, float] | OptNone = Field(
        default=None,
        description="The mass of the star in units of solar masses.",
    )
    st_rad: tuple[float, float] | OptNone = Field(
        default=None,
        description="The radius of the star in units of solar radii.",
    )
    st_lum: tuple[float, float] | OptNone = Field(
        default=None,
        description="The luminosity of the star in units of solar luminosity.",
    )
    st_age: tuple[float, float] | OptNone = Field(
        default=None,
        description="The age of the star in Giga years.",
    )
    sy_snum: tuple[float, float] | OptNone = Field(
        default=None, description="Number of stars in the system range"
    )
    sy_pnum: tuple[float, float] | OptNone = Field(
        default=None, description="Number of planets in the system range"
    )


class Star(BaseModel):
    """A host star and its key physical and positional properties."""

    model_config = ConfigDict(extra="forbid")
    hostname: str | None = Field(None, description="Name of the host stellar system")
    st_spectype: str | None = Field(None, description="Spectral type of the star")
    st_teff: float | None = Field(None, description="Effective temperature in Kelvins")
    st_mass: float | None = Field(None, description="Mass in solar masses")
    st_rad: float | None = Field(None, description="Radius in solar radii")
    st_lum: float | None = Field(None, description="Luminosity in solar luminosities")
    st_age: float | None = Field(None, description="Age in Giga years")
    sy_snum: int | None = Field(None, description="Number of stars in the system")
    sy_pnum: int | None = Field(None, description="Number of planets in the system")
    sy_dist: float | None = Field(None, description="Distance from the Sun in parsecs")
    glat: float | None = Field(None, description="Galactic latitude in degrees")
    glon: float | None = Field(None, description="Galactic longitude in degrees")
    ra: float | None = Field(None, description="Right ascension in degrees")
    dec: float | None = Field(None, description="Declination in degrees")


class JourneyQuery(BaseModel):
    source_planet: str = Field(description="Planet you wish to travel from")
    destination_planet: str = Field(description="Planet you wish to travel to")
    distance: float = Field(description="Distance between the two planets")
    cryo: bool = Field(
        description="Whether or not the customer want to be cryogenically suspended"
    )
    max_cost: float = Field(description="Filters flights that are above this cost")
    max_time: float = Field(
        description="Filters flights that take longer than this time"
    )
    airlines: list[str] = Field(description="List flights only from these airlines")
    ship_types: list[str] = Field(description="List flights only with these ship types")


class Journey(BaseModel):
    source_planet: str = Field(description="Planet you wish to travel from")
    destination_planet: str = Field(description="Planet you wish to travel to")
    airline: str = Field(description="Airline providing the service")
    airline_markup: float = Field(
        description="The markup the airline applies to the final cost"
    )
    transport: str = Field(description="The method of transport")
    final_cost: float = Field(description="The cost to travel to this planet")
    time_taken: float = Field(
        description="Time in years taken to get to destination planet"
    )
    base_cost: float = Field(
        description="The base cost per year of voyage for this vehicle, covering fuel, maintenance, and services"
    )
    living_cost: float = Field(
        description="The living cost per year of voyage for this vehicle"
    )
    insurance: float = Field(
        description="The cost of insurance for travelling in this vehicle"
    )
    survival: float = Field(
        description="The probability the customer will survive the journey"
    )


class GalacticCoord(BaseModel):
    """Galactic coordinates of a celestial object."""

    glon: float = Field(description="Galactic longitude in degrees")
    glat: float = Field(description="Galactic latitude in degrees")
    sy_dist: float = Field(description="Distance from the Sun in parsecs")


class DistanceRequest(BaseModel):
    """A pair of galactic coordinates to compute the distance between."""

    source: GalacticCoord = Field(description="The origin coordinate")
    dest: GalacticCoord = Field(description="The destination coordinate")


class DistanceResponse(BaseModel):
    """The computed distance between two celestial objects."""

    distance_ly: float = Field(
        description="Distance between the two objects in light years"
    )
