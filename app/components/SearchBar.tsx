import {
	Combobox,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
} from "@headlessui/react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaSearch } from "react-icons/fa";
import { BlurredItem } from "~/components/BlurredItem";
import { ExplorePage } from "~/components/ExplorePage";

export type SearchBarProps = {
	homePlanet: string;
	destinationPlanet: string;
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

const EXPLORE_OPTION = "__EXPLORE__";

const OPTION_CLASS = (focus: boolean) =>
	`px-4 py-2 cursor-pointer text-white ${focus ? "bg-blue-600" : "bg-transparent"}`;

type PlanetComboboxProps = {
	id: string;
	placeholder: string;
	value: string;
	onChange: (value: string) => void;
	compact: boolean;
	extraOptions?: React.ReactNode;
};

const PlanetCombobox = ({
	id,
	placeholder,
	value,
	onChange,
	compact,
	extraOptions,
}: PlanetComboboxProps) => {
	const inputRef = useRef<HTMLInputElement | null>(null);
	const lastValid = useRef(value);
	const [query, setQuery] = useState("");
	const [isOpen, setIsOpen] = useState(false);

	const filtered = PLANET_OPTIONS.filter((p) =>
		p.toLowerCase().includes(query.toLowerCase()),
	);

	const handleSelect = (selected: string | null) => {
		if (!selected) {
			onChange("");
			setQuery("");
			lastValid.current = "";
			return;
		}
		onChange(selected);
		setQuery(selected);
		lastValid.current = selected;
		setIsOpen(false);
		inputRef.current?.blur();
	};

	const handleClear = (e: React.MouseEvent) => {
		e.preventDefault();
		onChange("");
		setQuery("");
		lastValid.current = "";
		inputRef.current?.focus();
	};

	const commonComboBoxClasses =
		"border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all w-full";

	return (
		<Combobox value={value} onChange={handleSelect}>
			<div className="relative">
				<ComboboxInput
					ref={inputRef}
					id={id}
					placeholder={placeholder}
					className={
						commonComboBoxClasses +
						(compact ? " px-4 py-2 pr-10 text-sm" : " px-6 py-4 pr-12 text-lg")
					}
					autoComplete="off"
					value={value}
					onChange={(e) => {
						setQuery(e.target.value);
						onChange(e.target.value);
						setIsOpen(true);
					}}
					onFocus={(e) => {
						setIsOpen(true);
						e.target.select();
					}}
					onBlur={() => {
						setTimeout(() => {
							setIsOpen(false);
							onChange(lastValid.current);
							setQuery(lastValid.current);
						}, 200);
					}}
				/>

				{value && (
					<button
						type="button"
						className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
						onMouseDown={handleClear}
					>
						✕
					</button>
				)}

				{isOpen && (filtered.length > 0 || extraOptions) && (
					<ComboboxOptions
						static
						className="absolute z-20 mt-2 w-full rounded-xl border border-white/10 bg-gray-900 shadow-lg max-h-64 overflow-auto"
					>
						{extraOptions}
						{filtered.map((planet) => (
							<ComboboxOption
								key={planet}
								value={planet}
								className={({ focus }) => OPTION_CLASS(focus)}
							>
								{planet}
							</ComboboxOption>
						))}
					</ComboboxOptions>
				)}
			</div>
		</Combobox>
	);
};

const Tooltip = ({ text }: { text: string }) => (
	<div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded-lg py-2 px-3 w-max border border-gray-700 z-10">
		{text}
		<div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
	</div>
);

/**
 * Scroll-aware gradient overlay: shows a fade at the bottom when there's more to scroll,
 * disappears when the user reaches the end.
 */
function useScrollFade(ref: React.RefObject<HTMLDivElement | null>) {
	const [showFade, setShowFade] = useState(false);

	const check = useCallback(() => {
		const el = ref.current;
		if (!el) return;
		const hasOverflow = el.scrollHeight > el.clientHeight + 4;
		const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
		setShowFade(hasOverflow && !atBottom);
	}, [ref]);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		check();
		el.addEventListener("scroll", check, { passive: true });
		const ro = new ResizeObserver(check);
		ro.observe(el);
		return () => {
			el.removeEventListener("scroll", check);
			ro.disconnect();
		};
	}, [ref, check]);

	return showFade;
}

export const SearchBar = ({
	onSubmit,
	isExploreMode,
	onExploreModeChange,
}: {
	onSubmit: (inputs: SearchBarProps) => void;
	isExploreMode: boolean;
	onExploreModeChange: (v: boolean) => void;
}) => {
	const {
		control,
		handleSubmit,
		getValues,
		formState: { errors },
		setValue,
	} = useForm<SearchBarProps>({
		defaultValues: {
			homePlanet: "",
			destinationPlanet: "",
		},
	});

	const destinationInputRef = useRef<HTMLInputElement | null>(null);
	const exploreScrollRef = useRef<HTMLDivElement | null>(null);
	const showScrollFade = useScrollFade(exploreScrollRef);

	const openDestinationSearch = () => {
		onExploreModeChange(false);
		requestAnimationFrame(() => destinationInputRef.current?.focus());
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="flex flex-col gap-4 w-full max-w-5xl px-4"
		>
			<div className="flex gap-6 items-end">
				<div className="flex-1 flex flex-col">
					<BlurredItem>
						<label
							htmlFor="homePlanet"
							className="text-sm font-semibold text-white uppercase tracking-wider"
						>
							Home Planet
						</label>
					</BlurredItem>
					<Controller
						name="homePlanet"
						control={control}
						render={({ field }) => (
							<PlanetCombobox
								id="homePlanet"
								placeholder="Enter home planet"
								value={field.value ?? ""}
								onChange={field.onChange}
								compact={isExploreMode}
							/>
						)}
					/>
				</div>

				{/* Destination Planet */}
				<div className="relative flex-1 flex flex-col">
					<BlurredItem>
						<label
							htmlFor="destinationPlanet"
							className="text-sm font-semibold text-white uppercase tracking-wider"
						>
							Destination Planet
						</label>
					</BlurredItem>

					{isExploreMode ? (
						<div className="relative group">
							<button
								type="button"
								className="px-4 py-2 text-sm border-2 border-purple-500/60 rounded-xl backdrop-blur-sm  bg-purple-500/10 text-white/90 text-left w-full hover:border-purple-400 transition-all"
								onClick={openDestinationSearch}
							>
								<div className="flex items-center gap-2">
									<FaSearch /> Exploration Mode
								</div>
							</button>
							<Tooltip text="Click to search for a specific destination instead" />
						</div>
					) : (
						<Controller
							name="destinationPlanet"
							control={control}
							rules={{
								required: true,
								validate: (v) =>
									v !== getValues("homePlanet") ||
									"Destination cannot be the same as home planet",
							}}
							render={({ field }) => (
								<PlanetCombobox
									id="destinationPlanet"
									placeholder="Enter destination planet"
									value={field.value ?? ""}
									onChange={(value) => {
										if (value === EXPLORE_OPTION) {
											onExploreModeChange(true);
											setValue("destinationPlanet", "");
											return;
										}
										onExploreModeChange(false);
										field.onChange(value);
									}}
									compact={isExploreMode}
									extraOptions={
										<ComboboxOption
											value={EXPLORE_OPTION}
											className={({ focus }) =>
												`px-4 py-2 cursor-pointer text-white font-semibold ${focus ? "bg-purple-700" : "bg-purple-900/40"}`
											}
										>
											<div className="flex flex-col">
												<div className="flex items-center gap-2">
													<FaSearch /> Explore Everywhere
												</div>
												<div className="text-xs text-gray-300 mt-1 font-normal">
													Pick some criteria and we'll show you all the places
													you can go!
												</div>
											</div>
										</ComboboxOption>
									}
								/>
							)}
						/>
					)}

					{errors.destinationPlanet && (
						<span className="absolute-bottom-6 left-0 text-red-300 text-xs font-semibold">
							{errors.destinationPlanet.message}
						</span>
					)}
				</div>
			</div>

			{isExploreMode && (
				<div className="relative rounded-xl border border-white/10 bg-black/40 text-white text-sm">
					<div
						ref={exploreScrollRef}
						className="p-2 max-h-[70vh] overflow-y-auto scroll-smooth"
					>
						<ExplorePage />
					</div>
					<div
						className={`pointer-events-none absolute bottom-0 left-0 right-0 h-16 rounded-b-xl bg-linear-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
							showScrollFade ? "opacity-100" : "opacity-0"
						}`}
					>
						<div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/50 text-xs flex flex-col items-center gap-0.5">
							<span>Scroll for more</span>
							<span className="animate-bounce">↓</span>
						</div>
					</div>
				</div>
			)}

			<button
				type="submit"
				className="px-10 py-2 bg-linear-to-r from-blue-500 via-purple-500 to-blue-500 bg-size-[200%_100%] hover:bg-right text-white text-lg font-bold rounded-xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 flex items-center justify-center gap-3 mx-auto"
			>
				<FaSearch className="text-base" />
				{isExploreMode ? "Explore" : "Search"}
			</button>
		</form>
	);
};
