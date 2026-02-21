import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
	input: [
		"https://spacescanner.murraygrov.es/api/openapi.json",
		"http://127.0.0.1:8000/openapi.json",
	],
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
