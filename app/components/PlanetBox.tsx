import { Link } from "react-router";
import type { Planet } from "~/client/gen";
import { Badge } from "~/components/Badge";
import { useLazyLoad } from "~/hooks/useLazyLoad";
import { usePlanetDescription } from "~/hooks/usePlanetDescription";
import {
	getPlanetType,
	getSystemLabel,
	getTempZone,
} from "~/lib/classifications";

export const PlanetBox = ({
	planet,
	homePlanet,
}: {
	planet: Planet;
	homePlanet?: string | null;
}) => {
	const { ref, shouldLoad } = useLazyLoad();

	const { data: descriptionLines = [], isLoading } = usePlanetDescription(
		shouldLoad ? (planet.pl_name ?? undefined) : undefined,
	);

	const planetType = getPlanetType(planet.pl_rade);
	const tempZone = getTempZone(planet.pl_eqt);
	const systemLabel = getSystemLabel(planet.sy_snum);

	const linkTo = homePlanet
		? `/planet/${planet.pl_name}?homePlanet=${encodeURIComponent(homePlanet)}`
		: `/planet/${planet.pl_name}`;

	return (
		<Link to={linkTo} type="button">
			<div
				ref={ref}
				className="w-full max-w-2xl rounded-2xl border border-white/20 bg-black/30 backdrop-blur-md px-7 py-6 shadow-lg mx-2 my-4"
			>
				<h2 className="text-xl font-bold text-white leading-tight">
					{planet.pl_name}
				</h2>
				{(planetType || tempZone || systemLabel) && (
					<div className="flex flex-wrap gap-2 mt-2">
						{planetType && (
							<Badge colors={planetType.colors}>{planetType.label}</Badge>
						)}
						{tempZone && (
							<Badge colors={tempZone.colors}>{tempZone.label}</Badge>
						)}
						{systemLabel && <Badge preset="pink">{systemLabel}</Badge>}
					</div>
				)}
				<div className="mt-2 text-sm text-white/85 leading-relaxed">
					{!shouldLoad || isLoading ? (
						<span className="text-white/50">...</span>
					) : (
						descriptionLines
					)}
				</div>
			</div>
		</Link>
	);
};
