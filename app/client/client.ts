import type { SearchPlanetsData, SearchStarsData } from "~/client/gen";
import type { CreateClientConfig } from "./gen/client.gen";

const urls = [
	"http://127.0.0.1:8000",
	"https://spacescanner.murraygrov.es/api",
];

let workingUrl: string | undefined;
for (const url of urls) {
	try {
		const res = await fetch(`${url}/openapi.json`, {
			signal: AbortSignal.timeout(3000),
		});
		if (res.ok) {
			const text = await res.text();
			workingUrl = url;
			break;
		}
	} catch {}
}

if (!workingUrl) {
	console.error(
		"No working API endpoint found. Please ensure the backend is running.",
	);
}

export const createClientConfig: CreateClientConfig = (config) => ({
	...config,
	baseURL: workingUrl,
});
export type PlanetQuery = NonNullable<SearchPlanetsData["query"]>;
export type StarQuery = NonNullable<SearchStarsData["query"]>;
