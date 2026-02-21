import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("planet/:planetId", "./routes/planet.tsx")
] satisfies RouteConfig;
