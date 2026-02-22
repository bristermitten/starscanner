import { useQuery } from "@tanstack/react-query";
import { getDescriptionOptions } from "~/client/gen/@tanstack/react-query.gen";
import { DESCRIPTION_STALE_TIME, useDescriptionLines } from "./useDescription";

export function usePlanetDescription(planetName: string | undefined) {
  const query = useQuery({
    ...getDescriptionOptions({
      query: { pl_name: planetName },
    }),
    enabled: !!planetName,
    staleTime: DESCRIPTION_STALE_TIME,
  });

  return useDescriptionLines(query, planetName);
}
