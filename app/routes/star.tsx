import {
	type Planet,
	type Star,
	searchPlanets,
	searchStars,
} from "~/client/gen";
import Header from "~/components/Header";
import { StarPage } from "~/welcome/starPage";
import type { Route } from "./+types/star";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Star Details" },
		{ name: "description", content: "Explore star information." },
	];
}

function getBaseName(hostname: string): string {
	return hostname.replace(/\s+([A-Z]|\(AB\)|\(BC\))$/i, "");
}

export async function loader({
	params,
}: Route.LoaderArgs): Promise<
	{ star: Star; planets: Planet[]; companions: Star[] } | undefined
> {
	const { data: stars, error } = await searchStars({
		query: {
			hostname: params.name,
		},
	});
	if (error || !stars || stars.length === 0) {
		return undefined;
	}

	const star = stars[0];

	const { data: planets } = await searchPlanets({
		query: {
			hostname: params.name,
		},
	});

	let companions: Star[] = [];
	if (star.sy_snum != null && star.sy_snum >= 2 && star.hostname) {
		const baseName = getBaseName(star.hostname);
		const { data: allStars } = await searchStars({});
		if (allStars) {
			companions = allStars.filter(
				(s) =>
					s.hostname !== star.hostname &&
					s.hostname != null &&
					(s.hostname === baseName ||
						s.hostname.startsWith(baseName + " ") ||
						baseName.startsWith(getBaseName(s.hostname))),
			);
		}
	}

	return { star, planets: planets ?? [], companions };
}

export default function Component({ loaderData }: Route.ComponentProps) {
	if (loaderData === undefined) {
		return (
			<main className="flex h-screen w-full overflow-hidden">
				<div style={{ flex: 1 }}>
					<Header />
				</div>
				<div className="flex w-full h-full items-center justify-center">
					<div className="text-center px-6 max-w-3xl">
						<h1
							className="text-5xl md:text-6xl lg:text-7xl font-black tracking-widest mb-4 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg"
							style={{
								textShadow:
									"0 0 40px rgba(249, 115, 22, 0.5), 0 0 80px rgba(239, 68, 68, 0.3)",
							}}
						>
							STAR NOT FOUND
						</h1>
						<div className="h-1 w-32 bg-linear-to-r from-orange-500 to-pink-500 mx-auto mb-8 rounded-full" />
						<p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto">
							This star is not in our database. Explore other stars in our
							directory or check back later.
						</p>
						<div className="mt-10 flex gap-4 justify-center">
							<a
								href="/stars"
								className="px-8 py-3 border-2 border-white/40 hover:border-white/80 text-white font-bold rounded-lg transition-all hover:bg-white/10"
							>
								Browse Stars
							</a>
						</div>
					</div>
				</div>
			</main>
		);
	}
	return (
		<StarPage
			star={loaderData.star}
			planets={loaderData.planets}
			companions={loaderData.companions}
		/>
	);
}
