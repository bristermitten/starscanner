import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("planets", "./routes/planets.tsx"),
  route("planet/:name", "./routes/planet.tsx"),
  route("stars", "./routes/stars.tsx"),
  route("star/:name", "./routes/star.tsx"),
  route("results", "routes/search_results.tsx"),
  route("explore", "routes/explore.tsx"),
  route("ticket", "routes/ticket.tsx"),
] satisfies RouteConfig;
