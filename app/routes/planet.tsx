import { type Planet, type PlanetQuery, searchPlanets } from "~/client/gen";
import { PlanetPage } from "~/welcome/planetPage";
import type { Route } from "./+types/planet";
import { UnservicedPlanetPage } from "~/welcome/UnservicedPlanetPage";

const PSC_TO_LY = 3.26156;
const K_TO_C = -273.15;
const EARTH_MASS = 5.972e24;
const EARTH_RADIUS_KM = 6371;
const G = 6.6743e-11;

const TEST_PLANET: Planet = {
	pl_name: "EARTH",
	pl_rade: 100
}

function getGravity(massEarths: number, radiusEarths: number): number {
    const massKg = massEarths * EARTH_MASS;
    const radiusM = radiusEarths * EARTH_RADIUS_KM * 1000;
    return (massKg * G) / radiusM ** 2;
}

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Planet Details" },
		{ name: "description", content: "Explore planet information." },
	];
}

export async function getPlanet(planetQuery: PlanetQuery): Promise<Planet[]> {
	const response = await searchPlanets({
		body: planetQuery,
	});
	if (response.error) {
		throw new Error("Failed to fetch planets", { cause: response.error });
	}
	return response.data;
}

export async function loader({ params }: Route.LoaderArgs): Promise<Planet | undefined> {
	const { data, error } = await searchPlanets({
		body: {
			pl_name: params.name,
		},
	});
	if (error) {
		console.error(error);
		return undefined;
	}
	if (data === undefined || data.length === 0) {
		return undefined;
	}
	return data[0];
}

export default function Component({ loaderData }: Route.ComponentProps) {
	if (loaderData === undefined) {
		return <UnservicedPlanetPage/>;
	}
	return <PlanetPage planet={loaderData} />;
}

export function describe_planet(planet: Planet): string {
    const plName = planet.pl_name ?? "This world";
    const hostname = planet.hostname ?? null;
    const plOrbper = planet.pl_orbper ?? null;
    const plRade = planet.pl_rade ?? null;
    const plMasse = planet.pl_masse ?? null;
    const plEqt = planet.pl_eqt ?? null;
    const syDist = planet.sy_dist ?? null;

    const gravity =
        plMasse !== null && plRade !== null && plRade !== 0
            ? getGravity(plMasse, plRade)
            : null;

    let climate: string;
    if (plEqt === null) {
        climate = "its climate is still a mystery";
    } else if (plEqt < 180) {
        climate = "a deep-frozen world where ices likely dominate";
    } else if (plEqt < 260) {
        climate = "a cold world that may resemble an extreme winter planet";
    } else if (plEqt < 330) {
        climate = "in a temperate range (at least by equilibrium-temperature standards)";
    } else if (plEqt < 700) {
        climate = "a hot world, likely battered by intense stellar heating";
    } else {
        climate = "an ultra-hot world with extreme atmospheric conditions";
    }

    let sizeClass: string;
    if (plRade === null) {
        sizeClass = "unknown-size";
    } else if (plRade < 0.8) {
        sizeClass = "sub-Earth";
    } else if (plRade < 1.25) {
        sizeClass = "Earth-sized";
    } else if (plRade < 2.0) {
        sizeClass = "super-Earth";
    } else if (plRade < 6.0) {
        sizeClass = "Neptune-like";
    } else {
        sizeClass = "gas giant";
    }

    let orbitDesc: string;
    if (plOrbper === null) {
        orbitDesc = "its orbital period is unknown";
    } else if (plOrbper < 10) {
        orbitDesc = `it races around its star in just ${plOrbper.toFixed(1)} days`;
    } else if (plOrbper < 100) {
        orbitDesc = `it completes a year in ${plOrbper.toFixed(1)} days`;
    } else {
        orbitDesc = `its long year lasts about ${plOrbper.toFixed(1)} days`;
    }

    const details: string[] = [];
    if (plRade !== null) {
        details.push(`radius: ${plRade.toFixed(2)} R⊕`);
    }
    if (plMasse !== null) {
        details.push(`mass: ${plMasse.toFixed(2)} M⊕`);
    }
    if (gravity !== null) {
        details.push(`surface gravity: ${gravity.toFixed(2)} m/s²`);
    }
    if (plEqt !== null) {
        details.push(`equilibrium temperature: ${plEqt.toFixed(1)} K (${(plEqt + K_TO_C).toFixed(1)} °C)`);
    }
    if (syDist !== null) {
        details.push(`distance from Earth: ${(syDist * PSC_TO_LY).toFixed(1)} ly`);
    }

    const hostText = hostname ? `orbiting ${hostname}` : "orbiting its host star";
    const detailsText = details.length > 0 ? details.join("; ") : "no detailed physical measurements yet";

    return `${plName} is a ${sizeClass} exoplanet ${hostText}. Based on current data, ${orbitDesc}, and ${climate}. Key stats: ${detailsText}.`;
}
