import type { PlanetQuery } from "~/client/client";
import { type Planet, searchPlanets } from "~/client/gen";
import { PlanetPage } from "~/welcome/planetPage";
import { UnservicedPlanetPage } from "~/welcome/UnservicedPlanetPage";
import type { Route } from "./+types/planet";

const PSC_TO_LY = 3.26156;
const K_TO_C = -273.15;
const EARTH_MASS = 5.972e24;
const EARTH_RADIUS_KM = 6371;
const G = 6.6743e-11;

const TEST_PLANET: Planet = {
  pl_name: "EARTH",
  pl_rade: 100,
};

function getGravity(massEarths: number, radiusEarths: number): number {
  const massKg = massEarths * EARTH_MASS;
  const radiusM = radiusEarths * EARTH_RADIUS_KM * 1000;
  return (massKg * G) / radiusM ** 2;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Planet Details" },
    { name: "description", content: "Explore planet information." },
  ];
}

export async function getPlanet(planetQuery: PlanetQuery): Promise<Planet[]> {
  const response = await searchPlanets({
    query: planetQuery,
  });
  if (response.error) {
    throw new Error("Failed to fetch planets", { cause: response.error });
  }
  return response.data;
}

export async function loader({
  params,
}: Route.LoaderArgs): Promise<Planet | undefined> {
  const { data, error } = await searchPlanets({
    query: {
      pl_name: params.name,
    },
  });
  if (error) {
    console.error(error);
    return undefined;
  }
  if (data === undefined || data.length === 0) {
    return undefined;
  }
  return data[0];
}

export default function Component({ loaderData }: Route.ComponentProps) {
  if (loaderData === undefined) {
    return <UnservicedPlanetPage />;
  }
  return <PlanetPage planet={loaderData} />;
}
