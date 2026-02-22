import type { SearchPlanetsData } from "~/client/gen";
import type { CreateClientConfig } from "./gen/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
	...config,
	baseURL: "http://127.0.0.1:8000",
});

export type PlanetQuery = NonNullable<SearchPlanetsData["query"]>;
