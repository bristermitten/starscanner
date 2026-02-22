import { Link } from "react-router";
import type { Star } from "~/client/gen";
import { Badge } from "~/components/Badge";
import { useLazyLoad } from "~/hooks/useLazyLoad";
import { useStarDescription } from "~/hooks/useStarDescription";
import { getSpectralColor, getSystemLabel } from "~/lib/classifications";

export const StarBox = ({ star }: { star: Star }) => {
	const { ref, shouldLoad } = useLazyLoad();

	const { data: descriptionLines = [], isLoading } = useStarDescription(
		shouldLoad ? (star.hostname ?? undefined) : undefined,
	);

	const spectralColors = getSpectralColor(star.st_spectype);
	const systemLabel = getSystemLabel(star.sy_snum);

	return (
		<Link to={`/star/${star.hostname}`}>
			<div
				ref={ref}
				className="w-full max-w-2xl rounded-2xl border border-white/20 bg-black/30 backdrop-blur-md px-7 py-6 shadow-lg mx-2 my-4"
			>
				<h2 className="text-xl font-bold text-white leading-tight">
					{star.hostname}
				</h2>
				<div className="flex flex-wrap gap-2 mt-1">
					{star.st_spectype && (
						<Badge colors={spectralColors ?? undefined} preset="yellow">
							{star.st_spectype}
						</Badge>
					)}
					{star.sy_pnum != null && (
						<Badge preset="blue">
							{star.sy_pnum} planet{star.sy_pnum !== 1 ? "s" : ""}
						</Badge>
					)}
					{systemLabel && <Badge preset="pink">{systemLabel}</Badge>}
				</div>
				<p className="mt-2 text-sm text-white/85 leading-relaxed text-left">
					{!shouldLoad || isLoading ? (
						<span className="text-white/50">...</span>
					) : (
						descriptionLines.map((line) => line)
					)}
				</p>
			</div>
		</Link>
	);
};
