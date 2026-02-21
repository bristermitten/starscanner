import { useState } from "react";
import { BlurredItem } from "~/components/BlurredItem";
import { SearchBar } from "~/components/SearchBar";

type Inputs = {
	homePlanet: string;
	destinationPlanet: string;
	speciesLifespan?: number;
};

export function HomePage() {
	const [isExploreMode, setExploreMode] = useState(false);

	const onSubmit = (data: Inputs) => {
		alert(JSON.stringify(data));
	};

	return (
		<main className="flex min-h-screen w-full flex-col">
			<div
				className={`flex flex-col items-center w-full transition-all duration-500 ease-in-out ${isExploreMode ? "pt-6" : "pt-20"
					}`}
			>
				<div
					className={`relative flex justify-center px-20 transition-all duration-500 ease-in-out ${isExploreMode ? "py-2" : "py-10"
						}`}
				>
					<BlurredItem>
						<h1
							className={`relative z-10 font-bold tracking-tight text-white drop-shadow-lg text-center max-w-4xl transition-all duration-500 ease-in-out ${isExploreMode
									? "text-2xl md:text-3xl lg:text-4xl"
									: "text-5xl md:text-6xl lg:text-7xl"
								}`}
						>
							Destination: Anywhere in the Universe
						</h1>
					</BlurredItem>
				</div>

				<div
					className={`relative flex justify-center w-fit transition-all duration-500 ease-in-out overflow-hidden ${isExploreMode
							? "max-h-0 opacity-0 mt-0"
							: "max-h-20 opacity-100 mt-4"
						}`}
				>
					<BlurredItem>
						<h2 className="relative z-10 text-lg font-normal text-gray-200 lg:text-xl sm:px-16 xl:px-48 drop-shadow text-center">
							Starscanner takes you from Alpha Centauri to Zembretta
						</h2>
					</BlurredItem>
				</div>
			</div>

			<div
				className={`flex-1 flex items-start justify-center relative z-10 transition-all duration-500 ease-in-out ${isExploreMode ? "pt-4" : "pt-12"
					}`}
			>
				<SearchBar
					onSubmit={onSubmit}
					isExploreMode={isExploreMode}
					onExploreModeChange={setExploreMode}
				/>
			</div>
		</main>
	);
}
