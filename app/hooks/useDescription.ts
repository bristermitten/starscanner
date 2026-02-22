import type { UseQueryResult } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import Markdown from "react-markdown";

const STALE_TIME = 1000 * 60 * 60; // cache description queries for 1 hour

export { STALE_TIME as DESCRIPTION_STALE_TIME };

/**
 * turns a query with a string description into a query with an array of {@link ReactNode}s,
 * splitting the description by newlines and rendering each line as markdown.
 * @param query
 */
export function useDescriptionLines(
  query: UseQueryResult<string, unknown>,
  planetName: string,
) {
  const data: ReactNode[] =
    query.data
      ?.split("\n")
      .filter((line) => line.trim())
      .map((line, i) =>
        createElement(
          Markdown,
          {
            key: line.slice(0, 10) + planetName + i,
          },
          line,
        ),
      ) ?? [];

  return { ...query, data } as Omit<typeof query, "data"> & {
    data: ReactNode[];
  };
}
