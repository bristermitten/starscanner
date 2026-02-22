import { useEffect, useRef, useState } from "react";
import type { Planet } from "~/client/gen";
import { usePlanetDescription } from "~/hooks/usePlanetDescription";

export const PlanetBox = ({ planet }: { planet: Planet }) => {
	const [shouldLoad, setShouldLoad] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					setShouldLoad(true);
					observer.disconnect();
				}
			},
			{ rootMargin: "400px" },
		);

		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	const { data: descriptionLines = [], isLoading } = usePlanetDescription(
		shouldLoad ? (planet.pl_name ?? undefined) : undefined,
	);
	return (
		<button
			type="button"
			onClick={() => {
				window.location.href = `planet/${planet.pl_name}`;
			}}
		>
			<div
				ref={ref}
				className="w-full max-w-2xl rounded-2xl border border-white/20 bg-black/30 backdrop-blur-md px-7 py-6 shadow-lg mx-2 my-4"
			>
				<h2 className="text-xl font-bold text-white leading-tight">
					{planet.pl_name}
				</h2>
				<p className="mt-2 text-sm text-white/85 leading-relaxed">
					{!shouldLoad || isLoading ? (
						<span className="text-white/50">...</span>
					) : (
						descriptionLines.map((line, i) => (
							<span key={line.slice(0, 20)}>
								{line}
								{i < descriptionLines.length - 1 && <br />}
							</span>
						))
					)}
				</p>
			</div>
		</button>
	);
};
