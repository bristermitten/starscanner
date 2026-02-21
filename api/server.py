from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from scanner import galactic_distance, get_planets
from fastapi.routing import APIRoute

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://spacescanner.murrax.dev",
        "https://spacescanner.murraygrov.es",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

def use_route_names_as_operation_ids(app: FastAPI) -> None:
    """
    Simplify operation IDs so that generated API clients have simpler function
    names.

    Should be called only after all routes have been added.
    """
    for route in app.routes:
        if isinstance(route, APIRoute):
            route.operation_id = route.name  # in this case, 'read_items'




class PlanetQuery(BaseModel):
    hostname: str | None = None
    pl_name: str | None = None
    pl_rade: tuple[float, float] | None = None
    pl_masse: tuple[float, float] | None = None
    pl_eqt: tuple[float, float] | None = None
    sy_snum: tuple[float, float] | None = None
    sy_pnum: tuple[float, float] | None = None
    sy_mnum: tuple[float, float] | None = None
    st_spectype: str | None = None
    st_age: tuple[float, float] | None = None
    cb_flag: int | None = None


@app.get("/planets")
def search_planets(query: PlanetQuery):
    df = get_planets(
        hostname=query.hostname,
        pl_name=query.pl_name,
        pl_rade=query.pl_rade,
        pl_masse=query.pl_masse,
        pl_eqt=query.pl_eqt,
        sy_snum=query.sy_snum,
        sy_pnum=query.sy_pnum,
        sy_mnum=query.sy_mnum,
        st_spectype=query.st_spectype,
        st_age=query.st_age,
        cb_flag=query.cb_flag
    )
    return df.to_dict(orient="records")


class DistanceRequest(BaseModel):
    source: dict
    dest: dict


@app.get("/distance")
def compute_distance(data: DistanceRequest):
    d = galactic_distance(data.source, data.dest)
    return {"distance_ly": float(d)}


use_route_names_as_operation_ids(app)