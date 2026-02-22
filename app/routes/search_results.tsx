import { useMeasure } from "@uidotdev/usehooks";
import { Link, useSearchParams } from "react-router";
import { computeDistance, type Journey, searchJourneys } from "~/client/gen";
import Header from "~/components/Header";
import { SearchBar } from "~/components/SearchBar";
import type { Route } from "../../.react-router/types/app/routes/+types/search_results";
import { getPlanet } from "./planet";

const DEFAULT_AIRLINES = [
  "SolarFlairways",
  "Galactinomical",
  "Kepler Shuttles",
  "Air Zeta",
  "Carrington Luxe",
  "Beltrans AG",
];

const DEFAULT_SHIP_TYPES = [
  "Explorer 19 Shuttle",
  "Turing Speeder",
  "VX-A3 Slingshot",
  "Deep Space 10 Fusion Shuttle",
  "Gen 1 Warper",
];

export async function loader({ request }: Route.LoaderArgs): Promise<
  | {
      tickets?: Journey[];
      error?: string;
    }
  | { tickets: undefined; error: string }
  | { tickets: Array<Journey> }
> {
  const url = new URL(request.url);
  const from = url.searchParams.get("src");
  const to = url.searchParams.get("to");
  const maxPrice = Number(url.searchParams.get("maxPrice")) || 0;
  const maxTime = Number(url.searchParams.get("maxTime")) || 0;
  const airlinesParam = url.searchParams.get("airlines");
  const shipsParam = url.searchParams.get("ships");

  if (!from || !to) {
    return { tickets: [], error: "Missing source or destination" };
  }

  try {
    const source = (await getPlanet({ pl_name: from }))[0];
    const dest = (await getPlanet({ pl_name: to }))[0];
    const dist = (
      await computeDistance({
        body: {
          source: {
            glon: source.glon!,
            glat: source.glat!,
            sy_dist: source.sy_dist!,
          },
          dest: { glon: dest.glon!, glat: dest.glat!, sy_dist: dest.sy_dist! },
        },
      })
    ).data;

    const airlines = airlinesParam
      ? airlinesParam.split(",")
      : DEFAULT_AIRLINES;
    const shipTypes = shipsParam ? shipsParam.split(",") : DEFAULT_SHIP_TYPES;

    const results = (
      await searchJourneys({
        body: {
          source_planet: from,
          destination_planet: to,
          distance: dist?.distance_ly ?? 0,
          cryo: true,
          max_cost: maxPrice,
          max_time: maxTime,
          airlines,
          ship_types: shipTypes,
        },
      })
    ).data;

    return { tickets: results ?? [] };
  } catch (e) {
    return { tickets: undefined, error: String(e) };
  }
}

export default function SearchResults({ loaderData }: Route.ComponentProps) {
  const tickets = loaderData.tickets;

  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get("src") ?? "";
  const to = searchParams.get("to") ?? "";

  const airlinesParam = searchParams.get("airlines");
  const shipsParam = searchParams.get("ships");
  const maxPrice = Number(searchParams.get("maxPrice")) ?? "";
  const minPrice = Number(searchParams.get("minPrice")) ?? "";
  const maxTime = Number(searchParams.get("maxTime")) ?? "";
  const minTime = Number(searchParams.get("minTime")) ?? "";

  const selectedAirlines = Object.fromEntries(
    DEFAULT_AIRLINES.map((a) => [
      a,
      !airlinesParam || airlinesParam.split(",").includes(a),
    ]),
  );
  const selectedShips = Object.fromEntries(
    DEFAULT_SHIP_TYPES.map((s) => [
      s,
      !shipsParam || shipsParam.split(",").includes(s),
    ]),
  );

  function updateAirline(airline: string, checked: boolean) {
    setSearchParams((prev) => {
      const current =
        prev.get("airlines")?.split(",").filter(Boolean) ?? DEFAULT_AIRLINES;
      const updated = checked
        ? Array.from(new Set([...current, airline]))
        : current.filter((a) => a !== airline);
      if (updated.length === DEFAULT_AIRLINES.length) prev.delete("airlines");
      else prev.set("airlines", updated.join(","));
      return prev;
    });
  }
  function updateShip(ship: string, checked: boolean) {
    setSearchParams((prev) => {
      const current =
        prev.get("ships")?.split(",").filter(Boolean) ?? DEFAULT_SHIP_TYPES;
      const updated = checked
        ? Array.from(new Set([...current, ship]))
        : current.filter((s) => s !== ship);
      if (updated.length === DEFAULT_SHIP_TYPES.length) prev.delete("ships");
      else prev.set("ships", updated.join(","));
      return prev;
    });
  }
  function updateMaxPrice(value: number | null) {
    setSearchParams((prev) => {
      if (value != null && !Number.isNaN(value))
        prev.set("maxPrice", String(value));
      else prev.delete("maxPrice");
      return prev;
    });
  }
  function updateMinPrice(value: number | null) {
    setSearchParams((prev) => {
      if (value != null && !Number.isNaN(value))
        prev.set("minPrice", String(value));
      else prev.delete("minPrice");
      return prev;
    });
  }
  function updateMaxTime(value: number | null) {
    setSearchParams((prev) => {
      if (value != null && !Number.isNaN(value))
        prev.set("maxTime", String(value));
      else prev.delete("maxTime");
      return prev;
    });
  }
  function updateMinTime(value: number | null) {
    setSearchParams((prev) => {
      if (value != null && !Number.isNaN(value))
        prev.set("minTime", String(value));
      else prev.delete("minTime");
      return prev;
    });
  }

  function fakeAirport(full: string): string {
    const words = full.split(" ", 3);
    const code = ["", "", ""];
    let word = 0;
    const in_word = [0, 0, 0];
    while (code.map((x) => x.length).reduce((x, y) => x + y) < 3) {
      if (in_word[word] < words[word].length) {
        code[word] += words[word][in_word[word]];
      }
      in_word[word] += 1;
      word = (word + 1) % words.length;
    }
    return code.join("").toUpperCase();
  }

  const [widthRef, { width: midWidth }] = useMeasure();

  return (
    <div
      style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}
      className="gap-5 relative"
    >
      <div style={{ flex: 1 }}>
        <Header />
      </div>
      <div className="flex-1 mx-auto my-0.5">
        <div
          className="border border-white bg-black/10 backdrop-blur-sm rounded-xl py-3 px-1 ml-10"
          style={{ width: midWidth! }}
        >
          <SearchBar
            onSubmit={(inputs) => {
              setSearchParams((params) => {
                params.set("src", inputs.homePlanet);
                params.set("to", inputs.destinationPlanet);
                return params;
              });
            }}
            defaultValues={{ homePlanet: from, destinationPlanet: to }}
            isExploreMode={false}
            onExploreModeChange={() => {}}
            compact={true}
          />
        </div>
      </div>
      <div className="flex-5 flex flex-row gap-5 mb-15 px-[2.5dvw]">
        <div className="flex-initial shrink-3 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px]">
          <div className="min-w-fit my-1">
            <h2 className="text-lg font-bold">Price Range</h2>
            <div className="flex min-w-fit py-1 pb-3 pl-1 items-center gap-2">
              <input
                type="number"
                placeholder="min"
                size={2}
                value={minPrice}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => updateMinPrice(x.target.valueAsNumber)}
              ></input>
              <div className="border border-white w-2 h-0"></div>
              <input
                type="number"
                placeholder="max"
                size={5}
                value={maxPrice}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => updateMaxPrice(x.target.valueAsNumber)}
                onBlur={() => updateMaxPrice(maxPrice)}
              ></input>
            </div>
          </div>
          <hr />
          <div className="my-1">
            <h2 className="text-lg font-bold">Travel Years</h2>
            <div className="flex min-w-fit py-1 pb-3 pl-1 items-center gap-2">
              <input
                type="number"
                placeholder="min"
                size={2}
                value={minTime}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => updateMinTime(x.target.valueAsNumber)}
              ></input>
              <div className="border border-white w-2 h-0"></div>
              <input
                type="number"
                placeholder="max"
                size={5}
                value={maxTime}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => updateMaxTime(x.target.valueAsNumber)}
                onBlur={() => updateMaxTime(maxTime)}
              ></input>
            </div>
          </div>
          <hr />
          <div className="my-1">
            <h2 className="text-lg font-bold">Ship Type</h2>
            <div className="flex flex-col pl-1">
              {DEFAULT_SHIP_TYPES.map((ship_type) => {
                return (
                  <label key={ship_type}>
                    <input
                      type="checkbox"
                      className="accent-indigo-600"
                      name={ship_type}
                      checked={selectedShips[ship_type]}
                      onChange={(x) => {
                        updateShip(ship_type, x.currentTarget.checked);
                      }}
                    />
                    <span className="ml-2">{ship_type}</span>
                  </label>
                );
              })}
            </div>
          </div>
          <hr />
          <div className="my-1">
            <h2 className="text-lg font-bold">Airline</h2>
            <div className="flex flex-col pl-1">
              {DEFAULT_AIRLINES.map((airline) => {
                return (
                  <label key={airline}>
                    <input
                      type="checkbox"
                      className="accent-indigo-600"
                      name={airline}
                      checked={selectedAirlines[airline]}
                      onChange={(x) => {
                        updateAirline(airline, x.currentTarget.checked);
                      }}
                    />
                    <span className="ml-2">{airline}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
        <div
          className="flex-5 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px]"
          ref={widthRef}
        >
          <div className="flex flex-col gap-5">
            {(tickets ?? []).map((ticket) => {
              return (
                <div
                  className="border border-gray-400 rounded-sm p-3 bg-black/60 items-center flex"
                  key={`${ticket.airline}-${ticket.final_cost}-${ticket.transport}`}
                >
                  <span className="flex-1">
                    <p>{ticket.airline}</p>
                    <p className="text-sm">
                      <i>{ticket.transport}</i>
                    </p>
                  </span>
                  <div className="flex-2 items-center flex">
                    <span>
                      {/*<p>{moment(new Date()).format("DD/MM/YYYY")}</p>*/}
                      <p>{fakeAirport(from)}</p>
                    </span>
                    <span className="inline-block mx-2">
                      <span className="mx-10 text-nowrap">
                        {ticket.time_taken.toLocaleString("en", {
                          maximumFractionDigits: 0,
                        })}{" "}
                        years
                      </span>
                      <div className="flex flex-row items-center">
                        <div className="flex-10 border border-white border-dashed inline w-5 h-min mr-1"></div>
                        <img
                          src="/spaceship.svg"
                          className="invert inline h-4"
                          alt={"spaceship"}
                        />
                      </div>
                      <div className="w-full text-center">
                        <span className="text-center w-full mx-auto">
                          Survival{" "}
                          {(ticket.survival * 100).toLocaleString("en", {
                            maximumFractionDigits: 0,
                          })}
                          %
                        </span>
                      </div>
                    </span>
                    <span>
                      {/*<p>
                        {moment(new Date())
                          .add(moment.duration(ticket.time_taken, "years"))
                          .format("DD/MM/YYYY")}
                      </p>*/}
                      <p>{fakeAirport(to)}</p>
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-right mb-1">
                      ₰
                      {ticket.final_cost.toLocaleString("en", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <Link
                      to={`/ticket?journey=${JSON.stringify(ticket)}`}
                      className="block border border-gray-400 rounded-xl py-1 px-3 bg-indigo-600 font-bold mt-auto mb-0 w-fit  mr-0  ml-auto hover:bg-indigo-700"
                    >
                      <span>Buy</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex-1 grid gap-y-5 h-fit">
          <div className="flex-1 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px] h-fit">
            <h2 className="text-lg font-bold">
              Found flights? Now find a hotel
            </h2>
            <p>
              Get results from all the top hotel sites right here on
              Starscanner.
            </p>
            <button
              type="button"
              className="border border-gray-400 rounded-xl py-1 px-3 bg-indigo-600 font-bold mt-5 w-fit mx-auto hover:bg-indigo-700"
            >
              Explore hotels
            </button>
          </div>
          <div className="flex-1 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px] h-fit">
            <h2 className="font-bold text-lg">Rover hire in {to}</h2>
            <p>Don't stop at flights - find deals on wheels, too.</p>
            <div className="rounded-md bg-indigo-600 relative w-full min-w-[16em] min-h-fit p-3 mt-5 hover:bg-indigo-700">
              <img
                src="/rover.webp"
                alt={"space rover"}
                className="max-w-3/5 min-w-[10em] object-cover"
              />
              <div className="text-right float-right absolute right-3 top-3">
                <p className="">Rover hire from</p>
                <p className="text-sm">₰200 per day</p>
              </div>
            </div>
          </div>
          <div className="flex-1 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px] h-fit">
            <img src="/ad.png" />
          </div>
        </div>
      </div>
    </div>
  );
}
