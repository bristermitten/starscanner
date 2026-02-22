import type { PlanetQuery } from "~/client/client";
import { type Planet, searchPlanets } from "~/client/gen";
import { BlurredItem } from "~/components/BlurredItem";
import Header from "~/components/Header";
import { PlanetBox } from "~/components/PlanetBox";
import type { Route } from "./+types/explore";

/** Keys that are numeric _min/_max or cb_flag */
type TupleKey = {
	[K in keyof PlanetQuery]-?: NonNullable<PlanetQuery[K]> extends [
		number,
		number,
	]
		? K
		: never;
}[keyof PlanetQuery];

type StringKey = {
	[K in keyof PlanetQuery]-?: NonNullable<PlanetQuery[K]> extends string
		? K
		: never;
}[keyof PlanetQuery];

const tupleKeyMap: Record<TupleKey, true> = {
	pl_rade: true,
	pl_masse: true,
	pl_eqt: true,
	sy_snum: true,
	sy_pnum: true,
	sy_mnum: true,
	st_age: true,
	gravity: true,
	pl_orbeccen: true,
};

const stringKeyMap: Record<StringKey, true> = {
	hostname: true,
	pl_name: true,
	st_spectype: true,
};

function isTupleKey(key: string): key is TupleKey {
	return key in tupleKeyMap;
}

function isStringKey(key: string): key is StringKey {
	return key in stringKeyMap;
}

function parseQueryParams(url: URL): PlanetQuery {
	const query: PlanetQuery = {};

	for (const [key, value] of url.searchParams) {
		if (isTupleKey(key)) {
			const parts = value.split(",").map(Number);
			if (
				parts.length === 2 &&
				!Number.isNaN(parts[0]) &&
				!Number.isNaN(parts[1])
			) {
				(query as Required<Pick<PlanetQuery, TupleKey>>)[key] = [
					parts[0],
					parts[1],
				];
			}
		} else if (key === "cb_flag") {
			const num = Number(value);
			if (!Number.isNaN(num)) {
				query.cb_flag = Math.round(num);
			}
		} else if (isStringKey(key)) {
			(query as Required<Pick<PlanetQuery, StringKey>>)[key] = value;
		}
	}

	return query;
}

export async function loader({ request }: Route.LoaderArgs): Promise<{
	planets: Planet[];
	homePlanet: string | null;
}> {
	const url = new URL(request.url);
	const query = parseQueryParams(url);
	const homePlanet = url.searchParams.get("homePlanet");
	const { data, error } = await searchPlanets({ query });
	if (error) {
		console.error(error);
		return { planets: [], homePlanet };
	}
	return { planets: data ?? [], homePlanet };
}

export default function Explore({ loaderData }: Route.ComponentProps) {
	const { planets, homePlanet } = loaderData;

	return (
		<div className="w-full">
			<div style={{ flex: 1 }}>
				<Header />
			</div>
			<div className="text-center py-8">
				<BlurredItem>
					<h1
						className="text-6xl font-black tracking-widest bg-linear-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg"
						style={{
							textShadow:
								"0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(59, 130, 246, 0.3)",
						}}
					>
						EXPLORATION RESULTS
					</h1>
					<p className="text-white/70 mt-3 text-lg">
						{planets.length === 0
							? "No planets matched your query"
							: `${planets.length} planet${planets.length === 1 ? "" : "s"} found`}
					</p>
				</BlurredItem>
			</div>
			{planets.length > 0 ? (
				<div className="grid grid-cols-2 gap-4 px-4">
					{planets.map((planet, index) => (
						<PlanetBox
							key={`${planet.pl_name}-${index}`}
							planet={planet}
							homePlanet={homePlanet}
						/>
					))}
				</div>
			) : (
				<div className="text-center py-16">
					<p className="text-white/50 text-xl">
						Try adjusting your filters and searching again.
					</p>
				</div>
			)}
		</div>
	);
}
