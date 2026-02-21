import { SearchBar } from "~/components/SearchBar";

type Inputs = {
	homePlanet: string;
	destinationPlanet: string;
	speciesLifespan?: number;
};

export function HomePage() {
	const onSubmit = (data: Inputs) => {
		alert(JSON.stringify(data));
	};

	return (
		<main className="flex h-screen w-full flex-col overflow-hidden">
			<div className="flex flex-col items-center w-full pt-20">
				<div className="relative flex justify-center py-10 px-20">
					<div
						className="absolute inset-0 pointer-events-none z-0"
						style={{
							background:
								"radial-gradient(ellipse at center, black 40%, transparent 70%)",
						}}
					/>

					<h1 className="relative z-10 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl drop-shadow-lg text-center max-w-4xl">
						Destination: Anywhere in the Universe
					</h1>
				</div>

				<div className="relative flex justify-center w-fit mt-4">
					<div
						className="absolute inset-0 pointer-events-none z-0"
						style={{
							background:
								"radial-gradient(closest-side, black 50%, transparent 100%)",
						}}
					/>

					<h2 className="relative z-10 text-lg font-normal text-gray-200 lg:text-xl sm:px-16 xl:px-48 drop-shadow text-center">
						Starscanner takes you from Alpha Centauri to Zembretta
					</h2>
				</div>
			</div>

			<div className="flex-1 flex items-start justify-center pt-12 relative z-10">
				<SearchBar onSubmit={onSubmit} />
			</div>
		</main>
	);
}
