import { defineConfig } from "@hey-api/openapi-ts";

const urls = [
	"https://spacescanner.murraygrov.es/api/openapi.json",
	"http://127.0.0.1:8000/openapi.json",
];

let input: string | undefined;
for (const url of urls) {
	try {
		const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
		if (res.ok) {
			const text = await res.text();
			JSON.parse(text); //  validate it's real json
			input = url;
			break;
		}
	} catch {}
}

if (!input) {
	console.log("No OpenAPI spec available, skipping codegen.");
	process.exit(0);
}

export default defineConfig({
	input,
	output: { clean: true, path: "app/client/gen" },
	plugins: [
		"@hey-api/typescript",
		{
			name: "@hey-api/client-axios",
			runtimeConfigPath: "~/client/client",
		},
		"@hey-api/sdk",
	],
});
