import sqlite3
import pyvo as vo


columns = [  # all the columns we care about
    "pl_name",
    "hostname",
    "pl_letter",
    "discoverymethod",
    "disc_year",
    "disc_facility",
    "pl_rade",
    "pl_masse",
    "pl_dens",
    "pl_eqt",
    "pl_orbper",
    "pl_orbsmax",
    "pl_orbeccen",
    "pl_orbincl",
    "st_teff",
    "st_rad",
    "st_mass",
    "st_age",
    "st_spectype",
    "st_lum",
    "sy_snum",
    "sy_pnum",
    "sy_dist",
    "glat",
    "glon",
    "ra",
    "dec",
    "cb_flag",
]

con = sqlite3.connect("planets.db")

# create planets table
con.execute("""
CREATE TABLE IF NOT EXISTS exoplanets (
    pl_name TEXT,
    hostname TEXT,
    pl_letter TEXT,
    discoverymethod TEXT,
    disc_year INTEGER,
    disc_facility TEXT,
    pl_rade REAL,
    pl_masse REAL,
    pl_dens REAL,
    pl_eqt REAL,
    pl_orbper REAL,
    pl_orbsmax REAL,
    pl_orbeccen REAL,
    pl_orbincl REAL,
    st_teff REAL,
    st_rad REAL,
    st_mass REAL,
    st_age REAL,
    st_spectype TEXT,
    st_lum REAL,
    sy_snum INTEGER,
    sy_pnum INTEGER,
    sy_dist REAL,
    glat REAL,
    glon REAL,
    ra REAL,
    dec REAL,
    cb_flag INTEGER
    )
            """)


base_url = "https://exoplanetarchive.ipac.caltech.edu/TAP"
service = vo.dal.TAPService(base_url)


results = service.search("SELECT * FROM pscomppars")  # type: ignore[call-arg]
table = results.to_table()
df = table.to_pandas()
df.to_sql("exoplanets", con, if_exists="replace", index=False)
con.close()

