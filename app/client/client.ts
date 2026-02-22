import type { SearchPlanetsData } from "~/client/gen";
import type { CreateClientConfig } from "./gen/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
	...config,
	baseURL: "https://spacescanner.murraygrov.es/api/",
});

export type PlanetQuery = NonNullable<SearchPlanetsData["query"]>;
