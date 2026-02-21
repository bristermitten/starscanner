from pydantic import BaseModel, Field


class PlanetQuery(BaseModel):        
      """Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum value for that parameter, and it is inclusive."""                                                                                                                                                       
      hostname: str | None = Field(None, description="Name of the host stellar system")                                                                                                       
      pl_name: str | None = Field(None, description="Name of the exoplanet")                                                                                                                  
      pl_rade: tuple[float, float] | None = Field(None, description="Length of the line segment from the centre of the planet to its surface, measured in units of radius of the Earth.")
      pl_masse: tuple[float, float] | None = Field(None, description="The amount of matter in the planet measured in units of Earth masses.")
      pl_eqt: tuple[float, float] | None = Field(None, description="The equiblibrium temperature of the planet as modeled by a black body heated only by its host star, given in Kelvins.")
      sy_snum: tuple[float, float] | None = Field(None, description="Number of stars in the system range")
      sy_pnum: tuple[float, float] | None = Field(None, description="Number of planets in the system range")
      sy_mnum: tuple[float, float] | None = Field(None, description="Number of moons in the system range")
      st_spectype: str | None = Field(None, description="Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.")
      st_age: tuple[float, float] | None = Field(None, description="The age of the host star, given in Giga years.")
      cb_flag: int | None = Field(None, description="A flag that indicates if the planet orbits a binary system.")

class Planet(BaseModel):
      pl_name: str | None = None
      hostname: str | None = None
      pl_orbper: float | None = None
      pl_rade: float | None = None
      pl_masse: float | None = None
      pl_eqt: float | None = None
      glat: float | None = None
      glon: float | None = None
      sy_dist: float | None = None



class GalacticCoord(BaseModel):
    """Galactic coordinates of a celestial object."""
    glon: float = Field(description="Galactic longitude in degrees")
    glat: float = Field(description="Galactic latitude in degrees")
    sy_dist: float = Field(description="Distance from the Sun in parsecs")

class DistanceRequest(BaseModel):
    source: GalacticCoord
    dest: GalacticCoord

class DistanceResponse(BaseModel):
    distance_ly: float = Field(description="Distance between the two objects in light years")
