import type { PlanetQuery } from "~/client/client";
import { type Planet, searchPlanets } from "~/client/gen";
import { PlanetPage } from "~/welcome/planetPage";
import { UnservicedPlanetPage } from "~/welcome/UnservicedPlanetPage";
import type { Route } from "./+types/planet";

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

export async function loader({ params, request }: Route.LoaderArgs): Promise<{
	planet: Planet | undefined;
	homePlanet: string | null;
}> {
	const url = new URL(request.url);
	const homePlanet = url.searchParams.get("homePlanet");
	const { data, error } = await searchPlanets({
		query: {
			pl_name: params.name,
		},
	});
	if (error) {
		console.error(error);
		return { planet: undefined, homePlanet };
	}
	if (data === undefined || data.length === 0) {
		return { planet: undefined, homePlanet };
	}
	return { planet: data[0], homePlanet };
}

export default function Component({ loaderData }: Route.ComponentProps) {
	const { planet, homePlanet } = loaderData;
	if (planet === undefined) {
		return <UnservicedPlanetPage />;
	}
	return <PlanetPage planet={planet} homePlanet={homePlanet} />;
}
