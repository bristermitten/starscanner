
// provides type safety/inference
import type { Route } from "./+types/planet";
import type { Planet } from "~/types";
import { PlanetPage } from "../welcome/planetPage";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Planet Details" },
		{ name: "description", content: "Explore planet information." },
	];
}

export async function loader({ params }: Route.LoaderArgs): Promise<Planet> {
	const res = { id: 100, name: "EARTH", description: "Friendly planet" };
	return res;
}

export default function Component({
	loaderData,
}: Route.ComponentProps) {
	return <PlanetPage planet={loaderData} />;
}
