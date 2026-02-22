import { type Planet, searchPlanets } from "~/client/gen";
import { BlurredItem } from "~/components/BlurredItem";
import { PlanetBox } from "~/components/PlanetBox";
import type { Route } from "./+types/planet";

export async function loader({
	params,
}: Route.LoaderArgs): Promise<{ planets?: Planet[]; error?: string }> {
	const { data, error } = await searchPlanets({
		query: {
			pl_name: params.name,
		},
	});

	if (error) {
		console.error(error);
		return { error: "Failed to load planets. Please try again later." };
	}

	if (data === undefined || data.length === 0) {
		return { planets: [] };
	}

	return { planets: data };
}

export default function Component({ loaderData }: Route.ComponentProps) {
	const data = loaderData as { planets?: Planet[]; error?: string } | undefined;
	if (!data || "error" in data) {
		return (
			<div className="w-full flex items-center justify-center min-h-100">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-red-400 mb-2">
						Error Loading Planets
					</h2>
					<p className="text-gray-400">{data?.error ?? ""}</p>
				</div>
			</div>
		);
	}
	const planets = data.planets ?? [];
	const listItems = planets.map((planet, index) => (
		<PlanetBox key={`${planet.pl_name}-${index}`} planet={planet} />
	));
	return (
		<div className="w-full">
			<div className="text-center py-8">
				<BlurredItem>
					<h1
						className="text-6xl font-black tracking-widest bg-linear-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg"
						style={{
							textShadow:
								"0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(59, 130, 246, 0.3)",
						}}
					>
						PLANET DIRECTORY
					</h1>
				</BlurredItem>
			</div>
			<div className="grid grid-cols-2 gap-4 px-4">{listItems}</div>
		</div>
	);
}
