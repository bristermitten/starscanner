import { useForm } from "react-hook-form";

export type SearchBarProps = {
	homePlanet: string;
	destinationPlanet: string;
	speciesLifespan?: number;
};

const PLANET_OPTIONS = [
	"Earth",
	"Mars",
	"Venus",
	"Jupiter",
	"Saturn",
	"Uranus",
	"Neptune",
	"Mercury",
	"Pluto",
];

/**
 * Component for the search bar with source planet, destination planet, and the species lifespan
 * @constructor
 */
export const SearchBar = (props: {
	onSubmit: (inputs: SearchBarProps) => void;
}) => {
	const {
		register,
		handleSubmit,
		getValues,
		formState: { errors },
	} = useForm<SearchBarProps>();

	return (
		<form
			onSubmit={handleSubmit(props.onSubmit)}
			className="flex flex-col gap-6 w-full max-w-5xl px-4"
		>
			<datalist id="planet-options">
				{PLANET_OPTIONS.map((planet) => (
					<option key={planet} value={planet} />
				))}
			</datalist>

			<div className="flex gap-6 items-end">
				<div className="flex-1 flex flex-col">
					<label
						htmlFor="homePlanet"
						className="text-sm font-semibold text-white mb-3 uppercase tracking-wider"
					>
						Home Planet
					</label>
					<input
						id="homePlanet"
						type="text"
						placeholder="Enter home planet"
						list="planet-options"
						{...register("homePlanet")}
						className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"
					/>
				</div>
				<div className="relative flex-1 flex flex-col">
					<label
						htmlFor="destinationPlanet"
						className="text-sm font-semibold text-white mb-3 uppercase tracking-wider"
					>
						Destination Planet
					</label>
					<input
						id="destinationPlanet"
						type="text"
						list="planet-options"
						placeholder="Enter destination planet"
						{...register("destinationPlanet", {
							required: true,
							validate: (value) =>
								value !== getValues("homePlanet") ||
								"Destination cannot be the same as home planet",
						})}
						className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"
					/>
					{errors.destinationPlanet && (
						<span className="absolute -bottom-6 left-0 text-red-300 text-xs font-semibold">
							{errors.destinationPlanet.message}
						</span>
					)}
				</div>

				<div className="flex-1 flex flex-col">
					<div className="flex items-center gap-2 mb-3">
						<label
							htmlFor="speciesLifespan"
							className="text-sm font-semibold text-white uppercase tracking-wider"
						>
							Species Lifespan
							<span className="ml-2 text-xs text-gray-300 font-normal">
								(Optional)
							</span>
						</label>
						<div className="group relative cursor-help">
							<svg
								className="w-4 h-4 text-gray-300 hover:text-white transition-colors"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fillRule="evenodd"
									d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
									clipRule="evenodd"
								/>
							</svg>
							<div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded-lg py-2 px-3 w-max border border-gray-700 z-10">
								We'll only route you to places you can reach in your lifetime!
								<div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
							</div>
						</div>
					</div>
					<input
						id="speciesLifespan"
						type="number"
						placeholder="How long does your species live?"
						{...register("speciesLifespan", { valueAsNumber: true })}
						className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"
					/>
				</div>
			</div>
			<button
				type="submit"
				className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-400"
			>
				Search
			</button>
		</form>
	);
};
