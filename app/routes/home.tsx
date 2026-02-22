import { HomePage } from "../welcome/homePage";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Starscanner" },
		{ name: "description", content: "The best Intergalactic Travel Planner" },
	];
}

export default function Home() {
	return <HomePage />;
}
