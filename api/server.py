import logging
from typing import Annotated

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute
from planner import get_journeys
from scanner import (
    galactic_distance,
    get_planet_description,
    get_planets,
    get_star_description,
    get_stars,
)
from server_types import (
    DistanceRequest,
    DistanceResponse,
    Journey,
    JourneyQuery,
    Planet,
    PlanetQuery,
    Star,
    StarQuery,
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "https://starscanner.murrax.dev",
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


@app.get("/planets", response_model=list[Planet])
def search_planets(query: Annotated[PlanetQuery, Query()]) -> list[Planet]:
    logger.info("Searching planets with query: %s", query.model_dump(exclude_none=True))
    df = get_planets(query)
    return df


@app.post("/planner", response_model=list[Journey])
def search_journeys(query: JourneyQuery) -> list[Journey]:
    logger.info(
        "Searching journeys with query: %s", query.model_dump(exclude_none=True)
    )
    df = get_journeys(query)
    if df is None:
        logger.info("No results found")
        return []
    records = df.to_dict(orient="records")
    logger.info("Returning %d journeys", len(records))
    return [Journey(**row) for row in records]  # type: ignore[arg-type]


@app.post("/distance")
def compute_distance(data: DistanceRequest) -> DistanceResponse:
    logger.info("Computing distance from %s to %s", data.source, data.dest)
    d = galactic_distance(data.source, data.dest)
    logger.info("Distance: %.2f ly", float(d))
    return DistanceResponse(distance_ly=float(d))


@app.get("/description")
def get_description(query: Annotated[PlanetQuery, Query()]) -> str:
    logger.info(
        "Getting description for query: %s", query.model_dump(exclude_none=True)
    )
    description = get_planet_description(query)
    logger.info("Description: %s", description)
    return description


@app.get("/stars", response_model=list[Star])
def search_stars(query: Annotated[StarQuery, Query()]) -> list[Star]:
    logger.info("Searching stars with query: %s", query.model_dump(exclude_none=True))
    return get_stars(query)


@app.get("/star-description")
def get_star_desc(query: Annotated[StarQuery, Query()]) -> str:
    logger.info(
        "Getting star description for query: %s", query.model_dump(exclude_none=True)
    )
    description = get_star_description(query)
    logger.info("Star description: %s", description)
    return description


use_route_names_as_operation_ids(app)
