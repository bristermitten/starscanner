import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import type React from "react";
import { useCallback, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaSearch } from "react-icons/fa";
import type { PlanetQuery } from "~/client/client";
import { searchPlanetsOptions } from "~/client/gen/@tanstack/react-query.gen";
import { BlurredItem } from "~/components/BlurredItem";
import { ExplorePage } from "~/components/ExplorePage";
import { PlanetCombobox } from "~/components/PlanetCombobox";
import { createPortal } from "react-dom";

export type SearchBarProps = {
  homePlanet: string;
  destinationPlanet: string;
  exploreQuery?: PlanetQuery;
};
const EXPLORE_OPTION = "__EXPLORE__";

const Tooltip = ({ text }: { text: string }) => (
  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded-lg py-2 px-3 w-max border border-gray-700 z-10">
    {text}
    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
  </div>
);

export const SearchBar = ({
  onSubmit,
  isExploreMode,
  onExploreModeChange,
  loading,
  defaultValues,
  compact,
}: {
  onSubmit: (inputs: SearchBarProps) => void;
  isExploreMode: boolean;
  onExploreModeChange: (v: boolean) => void;
  loading?: boolean;
  defaultValues?: {
    homePlanet: string;
    destinationPlanet: string;
  };
  compact: boolean;
}) => {
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
    setValue,
  } = useForm<SearchBarProps>({
    defaultValues: {
      homePlanet: defaultValues?.homePlanet ?? "",
      destinationPlanet: defaultValues?.destinationPlanet ?? "",
    },
  });

  const exploreQueryRef = useRef<PlanetQuery>({});
  const [exploreQuery, setExploreQuery] = useState<PlanetQuery>({});
  const destinationInputRef = useRef<HTMLInputElement | null>(null);

  const planetOptions =
    useQuery({
      ...searchPlanetsOptions({ query: {} }),
      staleTime: Infinity,
    }).data ?? [];

  const planetNames = useMemo(
    () => planetOptions.map((p) => p.pl_name ?? "").filter((n) => n),
    [planetOptions],
  );

  const { data: prefetchData, isFetching: prefetching } = useQuery({
    ...searchPlanetsOptions({ query: exploreQuery }),
    enabled: isExploreMode,
    staleTime: 30_000,
  });
  const prefetchCount =
    isExploreMode && prefetchData ? prefetchData.length : null;

  const openDestinationSearch = () => {
    onExploreModeChange(false);
    requestAnimationFrame(() => destinationInputRef.current?.focus());
  };

  const handleExploreChange = useCallback((query: PlanetQuery) => {
    exploreQueryRef.current = query;
    setExploreQuery(query);
  }, []);

  return (
    <form
      onSubmit={handleSubmit((data) =>
        onSubmit(
          isExploreMode
            ? { ...data, exploreQuery: exploreQueryRef.current }
            : data,
        ),
      )}
      className={
        "flex gap-4 w-full max-w-5xl px-4" +
        (compact && !isExploreMode ? " flex-row" : " flex-col")
      }
    >
      <div className={"flex items-end" + (compact ? " gap-1" : " gap-6")}>
        <div className="relative flex-1 flex flex-col">
          {compact ? (
            <span />
          ) : (
            <BlurredItem>
              <label
                htmlFor="homePlanet"
                className="text-sm font-semibold text-white uppercase tracking-wider"
              >
                Home Planet
              </label>
            </BlurredItem>
          )}
          <Controller
            name="homePlanet"
            control={control}
            render={({ field }) => (
              <PlanetCombobox
                id="homePlanet"
                placeholder="Enter home planet"
                value={field.value ?? ""}
                planetOptions={planetNames}
                onChange={field.onChange}
                compact={isExploreMode || compact}
              />
            )}
          />
        </div>

        {compact && !isExploreMode ? (
          <span className="inline-block mx-2 h-full items-center">
            <div className="flex flex-row items-center h-full">
              <div className="flex-10 border border-white border-dashed inline w-5 h-min mr-1"></div>
              <img src="/spaceship.svg" className="invert inline h-4" />
            </div>
          </span>
        ) : (
          <span />
        )}

        {/* Destination Planet */}
        <div className="relative flex-1 flex flex-col">
          {compact ? (
            <span />
          ) : (
            <BlurredItem>
              <label
                htmlFor="destinationPlanet"
                className="text-sm font-semibold text-white uppercase tracking-wider"
              >
                Destination Planet
              </label>
            </BlurredItem>
          )}

          {isExploreMode ? (
            <div className="relative group">
              <button
                type="button"
                className="px-4 py-2 text-sm border-2 border-purple-500/60 rounded-xl backdrop-blur-sm  bg-purple-500/10 text-white/90 text-left w-full hover:border-purple-400 transition-all"
                onClick={openDestinationSearch}
              >
                <div className="flex items-center gap-2">
                  <FaSearch /> Exploration Mode
                </div>
              </button>
              <Tooltip text="Click to search for a specific destination instead" />
            </div>
          ) : (
            <Controller
              name="destinationPlanet"
              control={control}
              rules={{
                required: true,
                validate: (v) =>
                  v !== getValues("homePlanet") ||
                  "Destination cannot be the same as home planet",
              }}
              render={({ field }) => (
                <PlanetCombobox
                  id="destinationPlanet"
                  placeholder="Enter destination planet"
                  value={field.value ?? ""}
                  onChange={(value) => {
                    if (value === EXPLORE_OPTION) {
                      onExploreModeChange(true);
                      setValue("destinationPlanet", "");
                      return;
                    }
                    onExploreModeChange(false);
                    field.onChange(value);
                  }}
                  compact={isExploreMode || compact}
                  planetOptions={planetNames}
                  extraOptions={
                    compact ? (
                      <span />
                    ) : (
                      <ComboboxOption
                        value={EXPLORE_OPTION}
                        className={({ focus }) =>
                          `px-4 py-2 cursor-pointer text-white font-semibold ${focus ? "bg-purple-700" : "bg-purple-900/40"}`
                        }
                      >
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <FaSearch /> Explore Everywhere
                          </div>
                          <div className="text-xs text-gray-300 mt-1 font-normal">
                            Pick some criteria and we'll show you all the places
                            you can go!
                          </div>
                        </div>
                      </ComboboxOption>
                    )
                  }
                />
              )}
            />
          )}

          {errors.destinationPlanet && (
            <span className="absolute-bottom-6 left-0 text-red-300 text-xs font-semibold">
              {errors.destinationPlanet.message}
            </span>
          )}
        </div>
      </div>

      {isExploreMode && (
        <div className="rounded-xl border border-white/10 bg-black/40 text-white text-sm p-2">
          <ExplorePage onChange={handleExploreChange} />
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className={
          "py-2 bg-linear-to-r from-blue-500 via-purple-500 to-blue-500 bg-size-[200%_100%] hover:bg-right text-white text-lg font-bold rounded-xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 flex items-center justify-center gap-3 mx-auto disabled:opacity-60 disabled:cursor-not-allowed" +
          (compact ? " h-10 pl-4 pr-1 self-end mr-0" : " px-10")
        }
      >
        {loading ? (
          <>Loading...</>
        ) : (
          <>
            <FaSearch className="text-base" />
            {compact ? (
              <span />
            ) : isExploreMode ? (
              prefetching ? (
                "Counting..."
              ) : prefetchCount !== null ? (
                `Explore (${prefetchCount} planet${prefetchCount === 1 ? "" : "s"})`
              ) : (
                "Explore"
              )
            ) : (
              "Search"
            )}
          </>
        )}
      </button>
    </form>
  );
};
