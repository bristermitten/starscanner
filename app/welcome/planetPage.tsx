import React from "react";
import { getDescription, type Planet } from "~/client/gen";

type PlanetPageProps = {
	planet: Planet;
};

export function PlanetPage({ planet }: PlanetPageProps) {
	const [planetDescription, setPlanetDescription] = React.useState<string>("");

	React.useEffect(() => {
		(async () => {
			const { error, data } = await getDescription({
				query: {
					pl_name: planet.pl_name ?? undefined,
				},
			});
			if (error) {
				console.error("Failed to fetch planet description:", error);
				return;
			}
			setPlanetDescription(data);
		})();
	}, [planet]);
	return (
		<main className="flex h-screen w-full overflow-hidden">
			<div className="flex w-full h-full gap-8">
				<div className="w-1/3 flex flex-col items-start justify-start pt-12 pl-12 gap-6">
					<div className="rounded-xl bg-white/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
						<h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
							{planet.pl_name}
						</h1>
					</div>
					<div className="rounded-xl bg-white/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
						<div className="space-y-2 text-sm font-semibold tracking-wider text-gray-200">
							{planet.hostname && (
								<p>
									HOST STELLAR SYSTEM:{" "}
									<span className="text-white font-bold">
										{planet.hostname}
									</span>
								</p>
							)}
							{planet.pl_orbper && (
								<p>
									ORBITAL PERIOD:{" "}
									<span className="text-white font-bold">
										{planet.pl_orbper} days
									</span>
								</p>
							)}
							{planet.pl_rade && (
								<p>
									RADIUS:{" "}
									<span className="text-white font-bold">
										{planet.pl_rade} × Earth
									</span>
								</p>
							)}
							{planet.pl_masse && (
								<p>
									MASS:{" "}
									<span className="text-white font-bold">
										{planet.pl_masse} × Earth
									</span>
								</p>
							)}
							{planet.pl_eqt && (
								<p>
									TEMP:{" "}
									<span className="text-white font-bold">
										{planet.pl_eqt} K
									</span>
								</p>
							)}
							{planet.glat !== null && planet.glat !== undefined && (
								<p>
									LATITUDE:{" "}
									<span className="text-white font-bold">{planet.glat}°</span>
								</p>
							)}
							{planet.glon !== null && planet.glon !== undefined && (
								<p>
									LONGITUDE:{" "}
									<span className="text-white font-bold">{planet.glon}°</span>
								</p>
							)}
							{planet.sy_dist && (
								<p>
									DISTANCE:{" "}
									<span className="text-white font-bold">
										{planet.sy_dist} pc
									</span>
								</p>
							)}
						</div>
					</div>
				</div>

				<div className="w-2/3 flex items-start justify-start pt-12 pr-12">
					<div className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white shadow-xl">
						<h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
							Description
						</h3>
						<p className="text-lg leading-relaxed text-gray-100">
							{planetDescription || "No description available for this planet."}
						</p>
					</div>
				</div>
			</div>
		</main>
	);
}
