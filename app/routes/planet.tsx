// provides type safety/inference

import { type Planet, type PlanetQuery, searchPlanets } from "~/client/gen";

import { PlanetPage } from "../welcome/planetPage";
import type { Route } from "./+types/planet";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Planet Details" },
		{ name: "description", content: "Explore planet information." },
	];
}

// Send a POST request to create a new user, which takes a `User` object
// as the parameter and returns a void promise (since we won't be using the result)
export async function getPlanet(planetQuery: PlanetQuery): Promise<Planet[]> {
	const response = await searchPlanets({
		body: planetQuery,
	});
	if (response.error) {
		throw new Error("Failed to fetch planets", { cause: response.error });
	}
	return response.data;
}

export async function loader({ params }: Route.LoaderArgs): Promise<Planet> {
	const response = await fetch("https://spacescanner.murraygrov.es/api/earth");
	console.log(response);
	const result = (await response.json()) as Planet;
	return result;
}

export default function Component({ loaderData }: Route.ComponentProps) {
	return <PlanetPage planet={loaderData} />;
}
