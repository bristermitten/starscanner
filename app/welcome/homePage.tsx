import type React from "react";
import { useForm } from "react-hook-form";
import { SearchBar } from "~/components/SearchBar";

type Inputs = {
	homePlanet: string;
	destinationPlanet: string;
	speciesLifespan?: number;
};

export function HomePage() {
	const style: React.CSSProperties = {
		backgroundImage: "url(/space_bg.jpg)",
		backgroundSize: "cover",
		position: "relative",
	};

	const blurOverlay: React.CSSProperties = {
		position: "absolute",
		inset: 0,
		backdropFilter: "blur(1px)",
		pointerEvents: "none",
	};

	const onSubmit = (data: Inputs) => {
		alert(JSON.stringify(data));
		// Handle form submission logic here
	};

	return (
		<main style={style} className="flex h-screen">
			<div style={blurOverlay}></div>
			<div className="text-white flex-1 flex flex-col items-center justify-center relative z-10">
				<h1 className="mt-0 mb-4 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl drop-shadow-lg">
					Destination: Anywhere in the Universe
				</h1>
				<h2 className="mb-16 text-lg font-normal text-gray-200 lg:text-xl sm:px-16 xl:px-48 drop-shadow">
					Starscanner takes you from Alpha Centauri to Zembretta
				</h2>

				<SearchBar onSubmit={onSubmit}></SearchBar>
			</div>
		</main>
	);
}
