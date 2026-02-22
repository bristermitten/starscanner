import { useQuery } from "@tanstack/react-query";
import { getDescriptionOptions } from "~/client/gen/@tanstack/react-query.gen";

export function usePlanetDescription(planetName: string | undefined) {
	return useQuery({
		...getDescriptionOptions({
			query: { pl_name: planetName },
		}),
		enabled: !!planetName,
		staleTime: 1000 * 60 * 60,
	});
}
