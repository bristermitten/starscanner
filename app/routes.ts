import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("planets", "./routes/planets.tsx"),
	route("planet/:planetId", "./routes/planet.tsx"),
	route("results", "routes/search_results.tsx"),
] satisfies RouteConfig;
