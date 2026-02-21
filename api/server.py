from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from scanner import galactic_distance, get_planets
from fastapi.routing import APIRoute

from server_types import DistanceRequest, DistanceResponse, Planet, PlanetQuery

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
            route.operation_id = route.name



@app.post("/planets", response_model=list[Planet])
def search_planets(query: PlanetQuery) -> list[Planet]:
    df = get_planets(query)
    if df is None:
        return []
    return [Planet(**row) for row in df.to_dict(orient="records")] # type: ignore[arg-type]

@app.post("/distance")
def compute_distance(data: DistanceRequest) -> DistanceResponse:
    d = galactic_distance(data.source, data.dest)
    return DistanceResponse(distance_ly=float(d))


use_route_names_as_operation_ids(app)