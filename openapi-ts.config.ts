import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
	input: "https://spacescanner.murraygrov.es/api/openapi.json",
	output: { clean: true, path: "app/client/gen" },
	plugins: ["@hey-api/typescript", "@hey-api/client-axios", "@hey-api/sdk"],
});
