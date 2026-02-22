import type { SearchPlanetsData } from "~/client/gen";
import type { CreateClientConfig } from "./gen/client.gen";

const urls = [
	"http://127.0.0.1:8000/openapi.json",
	"https://spacescanner.murraygrov.es/api/openapi.json",
];

let workingUrl: string | undefined;
for (const url of urls) {
	try {
		const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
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
