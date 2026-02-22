from fastapi import Query
from pydantic import BaseModel, ConfigDict, Field


class PlanetQuery(BaseModel):        
      """Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum value for that parameter, and it is inclusive."""                                                                                                                                                       
      hostname: str = Field(None, description="Name of the host stellar system")
      pl_name: str = Field(None, description="Name of the exoplanet")
      pl_rade: tuple[float, float] = Field(None, description="Length of the line segment from the centre of the planet to its surface, measured in units of radius of the Earth.")
      pl_masse: tuple[float, float] = Field(None, description="The amount of matter in the planet measured in units of Earth masses.")
      pl_eqt: tuple[float, float] = Field(None, description="The equiblibrium temperature of the planet as modeled by a black body heated only by its host star, given in Kelvins.")
      sy_snum: tuple[float, float] = Field(None, description="Number of stars in the system range")
      sy_pnum: tuple[float, float] = Field(None, description="Number of planets in the system range")
      sy_mnum: tuple[float, float] = Field(None, description="Number of moons in the system range")
      st_spectype: str = Field(None, description="Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.")
      st_age: tuple[float, float] = Field(None, description="The age of the host star, given in Giga years.")
      cb_flag: int = Field(None, description="A flag that indicates if the planet orbits a binary system.")

class Planet(BaseModel):
      """An exoplanet and its key physical and positional properties."""
      model_config = ConfigDict(extra="allow")
      pl_name: str | None = Field(None, description="Name of the exoplanet")
      hostname: str | None = Field(None, description="Name of the host stellar system")
      pl_orbper: float | None = Field(None, description="Orbital period in days")
      pl_rade: float | None = Field(None, description="Planet radius in Earth radii")
      pl_masse: float | None = Field(None, description="Planet mass in Earth masses")
      pl_eqt: float | None = Field(None, description="Equilibrium temperature in Kelvins")
      glat: float | None = Field(None, description="Galactic latitude in degrees")
      glon: float | None = Field(None, description="Galactic longitude in degrees")
      sy_dist: float | None = Field(None, description="Distance from the Sun in parsecs")


class JourneyQuery(BaseModel):
    source_planet: str = Field(description="Planet you wish to travel from")
    destination_planet: str = Field(description="Planet you wish to travel to")
    distance: float = Field(description="Distance between the two planets")
    cryo: bool = Field(description="Whether or not the customer want to be cryogenically suspended")
    max_cost: float = Field(description="Filters flights that are above this cost")
    max_time: float = Field(description="Filters flights that take longer than this time")

class Journey(BaseModel):
     source_planet: str = Field(description="Planet you wish to travel from")
     destination_planet: str = Field(description="Planet you wish to travel to")
     airline: str = Field(description="Airline providing the service")
     airline_markup: float = Field(description="The markup the airline applies to the final cost")
     transport: str = Field(description="The method of transport")
     final_cost: float = Field(description="The cost to travel to this planet")
     time_taken: float = Field(description="Time in years taken to get to destination planet")
     base_cost: float = Field(description="The base cost per year of voyage for this vehicle, covering fuel, maintenance, and services")                
     living_cost: float = Field(description="The living cost per year of voyage for this vehicle")
     insurance: float = Field(description="The cost of insurance for travelling in this vehicle")
     survival: float = Field(description="The probability the customer will survive the journey")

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
    distance_ly: float = Field(description="Distance between the two objects in light years")
