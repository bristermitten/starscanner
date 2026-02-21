import { type Planet, type PlanetQuery, searchPlanets } from "~/client/gen";
import { client } from "~/client/gen/client.gen";
import { PlanetPage } from "~/welcome/planetPage";
import type { Route } from "./+types/planet";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Planet Details" },
		{ name: "description", content: "Explore planet information." },
	];
}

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
	console.log(client.baseURL);
	const { data, error } = await searchPlanets({
		body: {
			pl_name: params.planetId,
		},
	});
	if (error) {
		console.error(error);
		throw new Error("Failed to fetch planet", { cause: error });
	}
	if (data.length === 0) {
		throw new Error("Planet not found");
	}
	return data[0];
}

export default function Component({ loaderData }: Route.ComponentProps) {
	console.log(loaderData);
	return <PlanetPage planet={loaderData} />;
}
