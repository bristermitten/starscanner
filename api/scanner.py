import pyvo as vo
import pandas as pd

base_url = "https://exoplanetarchive.ipac.caltech.edu/TAP"
service = vo.dal.TAPService(base_url)

def galactic_distance(source, dest):
    """
    Compute the galactic distance between two celestial objects.
    
    :param source: The source object.
    :param dest: The destination object.
    """
    pass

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
    conditions = " AND ".join(conditions)
    query = f"""
    SELECT 
        pl_name, hostname, pl_orbper, pl_rade, pl_masse, pl_eqt
    FROM 
        ps
    WHERE
        {conditions}
    """
    print(query)
    results = service.search(query)
    table = results.to_table()
    df = table.to_pandas()
    return df



