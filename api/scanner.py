import pyvo as vo
import pandas as pd
import numpy as np

base_url = "https://exoplanetarchive.ipac.caltech.edu/TAP"
service = vo.dal.TAPService(base_url)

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

def galactic_distance(source, dest):
    """
    Compute the galactic distance between two celestial objects in lightyears.
    
    :param tuple source: The source object's galactic coordinates.
    :param tuple dest: The destination object's galactic coordinates.
    """
    x_s, y_s, z_s = galactic_to_cartesian(source["glon"], source["glat"], source["sy_dist"])
    x_d, y_d, z_d = galactic_to_cartesian(dest["glon"], dest["glat"], dest["sy_dist"])
    d = np.sqrt((x_s - x_d)**2 + (y_s - y_d)**2 + (z_s - z_d)**2)
    return d * PSC_TO_LY

def get_gravity(planet):
    M = planet["pl_masse"] * EARTH_MASS
    R = planet["pl_rade"] * EARTH_RADIUS
    return (M * G) / R**2 

def get_planets(pl_name=None, 
                hostname=None, 
                sy_snum=None, 
                sy_pnum=None, 
                sy_mnum=None, 
                cb_flag=None,
                pl_orbper=None,
                pl_rade=None,
                pl_masse=None,
                pl_eqt=None,
                st_spectype=None,
                st_age=None):
    """
    Returns all planets that satisfy the given keyword arguments. All tuple keywords are the respective minimum and maximum
    value for that parameter, and it is inclusive.

    :param str pl_name: The name of the exoplanet.
    :param str hostname: The name of the host stellar system.
    :param tuple sy_snym: The number of stars in the system.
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

    args = locals()
    for key in args.keys():
        value = args[key]
        if value is not None:
            if type(value) == str:
                conditions.append(f"{key} = '{value}'")
            elif type(value) == tuple:
                conditions.append(f"{key} BETWEEN {value[0]} AND {value[1]}")
            elif type(value) == int:
                conditions.append(f"{key} = {value}")
    if len(conditions) == 0:
        query = """
        SELECT
            TOP 10 *
        FROM
            ps
        """
    else: 
        conditions = " AND ".join(conditions)
        query = f"""
        SELECT 
            pl_name, hostname, pl_orbper, pl_rade, pl_masse, pl_eqt, glat, glon, sy_dist
        FROM 
            ps
        WHERE
            {conditions}
        """
    results = service.search(query)
    table = results.to_table()
    df = table.to_pandas()
    df["gravity"] = df.apply(get_gravity, axis=1)
    return df

get_planets()
