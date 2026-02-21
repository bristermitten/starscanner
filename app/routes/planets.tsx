import { type Planet, type PlanetQuery, searchPlanets } from "~/client/gen";
import type { Route } from "./+types/planet";
import { PlanetBox } from "~/components/PlanetBox";

const TEST_PLANET: Planet = {
	pl_name: "EARTH",
	pl_rade: 100,
    pl_eqt: 49,
    pl_masse: 10,
};

const TEST_PLANETS: Planet[] = [TEST_PLANET, TEST_PLANET,TEST_PLANET, TEST_PLANET, TEST_PLANET, TEST_PLANET,TEST_PLANET, TEST_PLANET, TEST_PLANET, TEST_PLANET];

export async function loader({ params }: Route.LoaderArgs): Promise<Planet[]> {
    const { data, error } = await searchPlanets({
        body: {
            pl_name: params.name,
        },
    });
    console.log(data)
    if (error) {
        console.error(error);
        return TEST_PLANETS;
    }
    if (data === undefined || data.length === 0) {
        return TEST_PLANETS;
    }
    return data;
}

export default function Component({ loaderData }: Route.ComponentProps) {
    const planets = Array.isArray(loaderData) ? loaderData : [loaderData as Planet];
    const listItems = planets.map((planet, index) => <PlanetBox key={`${planet.pl_name}-${index}`} planet={planet} />);
    return <div className="w-full">
        <div className="text-center py-8">
            <h1 className="text-6xl font-black tracking-widest bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg" style={{ textShadow: '0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(59, 130, 246, 0.3)' }}>
                PLANET DIRECTORY
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-4 px-4">{listItems}</div>
    </div>
}
