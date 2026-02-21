export interface Planet {
	pl_name: string; // The name of the exoplanet.
	hostname?: string; // The name of the host stellar system.
	sy_snym?: number; // The number of stars in the system.
	sy_pnum?: number; // The number of planets in the system.
	cb_flag?: number; // A flag that indicates if the planet orbits a binary system.
	pl_orbper?: number; // Time the planet takes to make a complete orbit of the host system in days.
	pl_rade?: number; // Length of the line segment from the centre of the planet to its surface, measured in units of radius of the Earth.
	pl_masse?: number; // The amount of matter in the planet measured in units of Earth masses.
	pl_eqt?: number; // The equiblibrium temperature of the planet as modeled by a black body heated only by its host star, given in Kelvins.
	st_spectype?: string; // Classification of the star based on their spectral characteristics, using the Morgan-Keenan system.
	st_age?: number; // The age of the host star, given in Giga years.
}

// mirrors definition in API
export interface PlanetQuery {
	hostname?: string;
	pl_rade?: [number, number]; // range between two values
	pl_masse?: [number, number]; // range between two values
	pl_eqt?: [number, number]; // range between two values
}
