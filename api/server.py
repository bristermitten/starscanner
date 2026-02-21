from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from scanner import galactic_distance, get_planets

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


class PlanetQuery(BaseModel):
    hostname: str | None = None
    pl_rade: tuple[float, float] | None = None
    pl_masse: tuple[float, float] | None = None
    pl_eqt: tuple[float, float] | None = None


@app.post("/planets")
def search_planets(query: PlanetQuery):
    df = get_planets(
        hostname=query.hostname,
        pl_rade=query.pl_rade,
        pl_masse=query.pl_masse,
        pl_eqt=query.pl_eqt,
    )
    return df.to_dict(orient="records")


class DistanceRequest(BaseModel):
    source: dict
    dest: dict


@app.post("/distance")
def compute_distance(data: DistanceRequest):
    d = galactic_distance(data.source, data.dest)
    return {"distance_ly": float(d)}
