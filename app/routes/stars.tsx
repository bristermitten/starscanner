import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useCallback } from "react";
import { type Star, searchStars } from "~/client/gen";
import { BlurredItem } from "~/components/BlurredItem";
import Header from "~/components/Header";
import { StarBox } from "~/components/StarBox";
import type { Route } from "./+types/stars";

export async function loader({
	params,
}: Route.LoaderArgs): Promise<{ stars?: Star[]; error?: string }> {
	const { data, error } = await searchStars({
		query: {},
	});

	if (error) {
		console.error(error);
		return { error: "Failed to load stars. Please try again later." };
	}

	if (data === undefined || data.length === 0) {
		return { stars: [] };
	}

	return { stars: data };
}

export default function Component({ loaderData }: Route.ComponentProps) {
	const data = loaderData as { stars?: Star[]; error?: string } | undefined;
	const stars = data?.stars ?? [];
	const error = data && "error" in data ? data.error : undefined;

	const rowCount = Math.ceil(stars.length / 2);

	const virtualizer = useWindowVirtualizer({
		count: rowCount,
		estimateSize: () => 180,
		overscan: 10,
	});

	const measureRef = useCallback(
		(el: HTMLDivElement | null) => {
			if (!el) return;
			const index = Number(el.dataset.index);
			if (!Number.isNaN(index)) {
				virtualizer.measureElement(el);
			}
		},
		[virtualizer],
	);

	if (error) {
		return (
			<div className="w-full flex items-center justify-center min-h-100">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-red-400 mb-2">
						Error Loading Stars
					</h2>
					<p className="text-gray-400">{error}</p>
				</div>
			</div>
		);
	}

	return (
		<div className="w-full">
			<div style={{ flex: 1 }}>
				<Header />
			</div>
			<div className="text-center py-8">
				<BlurredItem>
					<h1
						className="text-6xl font-black tracking-widest bg-linear-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent drop-shadow-lg"
						style={{
							textShadow:
								"0 0 30px rgba(234, 179, 8, 0.5), 0 0 60px rgba(249, 115, 22, 0.3)",
						}}
					>
						STAR DIRECTORY
					</h1>
					<p className="text-white/70 mt-3 text-lg">
						{stars.length === 0
							? "No stars found"
							: `${stars.length} star${stars.length === 1 ? "" : "s"} found`}
					</p>
				</BlurredItem>
			</div>
			<div
				className="px-4"
				style={{
					height: `${virtualizer.getTotalSize()}px`,
					position: "relative",
				}}
			>
				{virtualizer.getVirtualItems().map((virtualRow) => {
					const leftIndex = virtualRow.index * 2;
					const rightIndex = leftIndex + 1;
					return (
						<div
							key={virtualRow.index}
							ref={measureRef}
							data-index={virtualRow.index}
							className="grid grid-cols-2 gap-4"
							style={{
								position: "absolute",
								top: 0,
								left: 0,
								right: 0,
								transform: `translateY(${virtualRow.start}px)`,
							}}
						>
							<StarBox star={stars[leftIndex]} />
							{rightIndex < stars.length && (
								<StarBox star={stars[rightIndex]} />
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
}
