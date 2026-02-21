import type { Planet } from "~/client/gen";
import { describe_planet } from "~/routes/planet";

export const PlanetBox = ({
	planet
}: {
planet: Planet
}) => {
	return (
		<button onClick={() => {window.location.href=`planet/${planet.pl_name}`}}>
            <div className="w-full max-w-2xl rounded-2xl border border-white/20 bg-black/30 backdrop-blur-md px-7 py-6 shadow-lg mx-2 my-4">
			    <h2 className="text-xl font-bold text-white leading-tight">{planet.pl_name}</h2>
			    <p className="mt-2 text-sm text-white/85 leading-relaxed">{describe_planet(planet)}</p>
		    </div>
        </button> 
	);
};