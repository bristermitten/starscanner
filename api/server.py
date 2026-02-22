import logging
import math
from typing import Annotated

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute
from planner import get_journeys
from scanner import galactic_distance, get_planets
from server_types import (
    DistanceRequest,
    DistanceResponse,
    Journey,
    JourneyQuery,
    Planet,
    PlanetQuery,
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
    if df is None:
        logger.info("No results found")
        return []
    records = df.to_dict(orient="records")
    for record in records:
        for key, value in record.items():
            if isinstance(value, float) and math.isnan(value):
                record[key] = None
    logger.info("Returning %d planets", len(records))
    return [Planet(**row) for row in records]  # type: ignore[arg-type]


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


use_route_names_as_operation_ids(app)
