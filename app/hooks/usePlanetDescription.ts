import { useQuery } from "@tanstack/react-query";
import { createElement } from "react";
import Markdown from "react-markdown";
import { getDescriptionOptions } from "~/client/gen/@tanstack/react-query.gen";
export function usePlanetDescription(planetName: string | undefined) {
	const query = useQuery({
		...getDescriptionOptions({
			query: { pl_name: planetName },
		}),
		enabled: !!planetName,
		staleTime: 1000 * 60 * 60,
	});

	return {
		...query,
		data:
			query.data
				?.split("\n")
				.filter((line) => line.trim())
				.map((line) =>
					createElement(Markdown, { key: line.slice(0, 10) }, line),
				) ?? [],
	};
}
