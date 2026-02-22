import { Link } from "react-router";
import type { Planet, Star } from "~/client/gen";
import Header from "~/components/Header";
import { PlanetBox } from "~/components/PlanetBox";
import { useStarDescription } from "~/hooks/useStarDescription";
import { getSpectralColor, getSystemLabel } from "~/lib/classifications";

type StarPageProps = {
	star: Star;
	planets: Planet[];
	companions?: Star[];
};

export function StarPage({ star, planets, companions = [] }: StarPageProps) {
	const { data: description = [], isLoading } = useStarDescription(
		star.hostname ?? undefined,
	);

	const spectralColors = getSpectralColor(star.st_spectype);
	const systemLabel = getSystemLabel(star.sy_snum);

	return (
		<main className="flex flex-col min-h-screen w-full">
			<div style={{ flex: 1 }}>
				<Header />
			</div>
			<div className="flex w-full h-full gap-8 flex-1">
				<div className="w-1/3 flex flex-col items-start justify-start pt-12 pl-12 gap-6">
					<div className="rounded-xl bg-white/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
						<h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
							{star.hostname}
						</h1>
					</div>
					<div className="rounded-xl bg-white/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
						<div className="space-y-2 text-sm font-semibold tracking-wider text-gray-200">
							{systemLabel && (
								<p>
									SYSTEM TYPE:{" "}
									<span className="text-pink-300 font-bold">{systemLabel}</span>
								</p>
							)}
							{star.st_spectype && (
								<p>
									SPECTRAL TYPE:{" "}
									<span
										className={`font-bold ${spectralColors?.text ?? "text-white"}`}
									>
										{star.st_spectype}
									</span>
								</p>
							)}
							{star.st_teff != null && (
								<p>
									TEMPERATURE:{" "}
									<span className="text-white font-bold">{star.st_teff} K</span>
								</p>
							)}
							{star.st_mass != null && (
								<p>
									MASS:{" "}
									<span className="text-white font-bold">
										{star.st_mass} M☉
									</span>
								</p>
							)}
							{star.st_rad != null && (
								<p>
									RADIUS:{" "}
									<span className="text-white font-bold">{star.st_rad} R☉</span>
								</p>
							)}
							{star.st_lum != null && (
								<p>
									LUMINOSITY:{" "}
									<span className="text-white font-bold">{star.st_lum} L☉</span>
								</p>
							)}
							{star.st_age != null && (
								<p>
									AGE:{" "}
									<span className="text-white font-bold">
										{star.st_age} Gyr
									</span>
								</p>
							)}
							{star.sy_dist != null && (
								<p>
									DISTANCE:{" "}
									<span className="text-white font-bold">
										{star.sy_dist} pc
									</span>
								</p>
							)}
							{star.sy_pnum != null && (
								<p>
									PLANETS:{" "}
									<span className="text-white font-bold">{star.sy_pnum}</span>
								</p>
							)}
							{star.sy_snum != null && (
								<p>
									STARS IN SYSTEM:{" "}
									<span className="text-white font-bold">{star.sy_snum}</span>
								</p>
							)}
						</div>
					</div>
				</div>

				<div className="w-2/3 flex flex-col items-start justify-start pt-12 pr-12 gap-6">
					<div className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white shadow-xl">
						<h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
							Description
						</h3>
						<p className="text-lg leading-relaxed text-gray-100">
							{isLoading
								? "Loading Description..."
								: description.map((line) => line)}
						</p>
					</div>

					{companions.length > 0 && (
						<div className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white shadow-xl">
							<h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
								Companion Stars
							</h3>
							<div className="flex flex-wrap gap-3">
								{companions.map((companion) => (
									<Link
										key={companion.hostname}
										to={`/star/${companion.hostname}`}
										className="px-4 py-2 rounded-lg bg-pink-500/10 border border-pink-500/30 text-pink-300 hover:bg-pink-500/20 transition-colors font-semibold"
									>
										{companion.hostname}
									</Link>
								))}
							</div>
						</div>
					)}

					{planets.length > 0 && (
						<div className="w-full">
							<h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
								Planets
							</h3>
							<div className="grid grid-cols-2 gap-4">
								{planets.map((planet, i) => (
									<PlanetBox key={`${planet.pl_name}-${i}`} planet={planet} />
								))}
							</div>
						</div>
					)}
				</div>
			</div>
		</main>
	);
}
