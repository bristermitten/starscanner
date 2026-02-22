import { useQuery } from "@tanstack/react-query";
import { getStarDescOptions } from "~/client/gen/@tanstack/react-query.gen";
import { DESCRIPTION_STALE_TIME, useDescriptionLines } from "./useDescription";

export function useStarDescription(hostname: string | undefined) {
	const query = useQuery({
		...getStarDescOptions({
			query: { hostname },
		}),
		enabled: !!hostname,
		staleTime: DESCRIPTION_STALE_TIME,
	});

	return useDescriptionLines(query);
}
