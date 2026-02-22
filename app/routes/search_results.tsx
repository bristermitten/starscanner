import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { computeDistance, type Journey, searchJourneys } from "~/client/gen";
import Header from "~/components/Header";
import { SearchBar } from "~/components/SearchBar";
import SearchSummary from "~/components/SearchSummary";
import { getPlanet } from "./planet";
import { Checkbox } from "@headlessui/react";
import { useMeasure } from "@uidotdev/usehooks";

export default function SearchResults() {
  let [exploreMode, setExploreMode] = useState(false);

  const airlines = [
    "SolarFlairways",
    "Galactinomical",
    "Kepler Shuttles",
    "Air Zeta",
    "Carrington Luxe",
    "Beltrans AG",
  ];

  const [selectedAirlines, setSelectedAirlines] = useState(
    Object.fromEntries(airlines.map((x) => [x, true])),
  );

  const ship_types = [
    "Explorer 19 Shuttle",
    "Turing Speeder",
    "VX-A3 Slingshot",
    "Deep Space 10 Fusion Shuttle",
    "Gen 1 Warper",
  ];

  const [selectedShips, setSelectedShips] = useState(
    Object.fromEntries(ship_types.map((x) => [x, true])),
  );

  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [minTime, setMinTime] = useState<number | null>(null);
  const [maxTime, setMaxTime] = useState<number | null>(null);

  const [tickets, setTickets] = useState<Journey[]>([]);

  const [searchParams, setSearchParams] = useSearchParams();
  let from = searchParams.get("src")!;
  let to = searchParams.get("to")!;

  useEffect(() => {
    (async () => {
      console.log("refetching");
      from = searchParams.get("src")!;
      to = searchParams.get("to")!;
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
            dest: {
              glon: dest.glon!,
              glat: dest.glat!,
              sy_dist: dest.sy_dist!,
            },
          },
        })
      ).data;
      console.log("in req", selectedAirlines);
      const results = (
        await searchJourneys({
          body: {
            source_planet: from,
            destination_planet: to,
            distance: dist?.distance_ly!,
            cryo: true,
            max_cost: (Number.isNaN(maxPrice) ? 0 : maxPrice) ?? 0,
            max_time: (Number.isNaN(maxTime) ? 0 : maxTime) ?? 0,
            airlines: Object.entries(selectedAirlines)
              .filter(([key, val]) => val)
              .map(([key, val]) => key),
            ship_types: Object.entries(selectedShips)
              .filter(([key, val]) => val)
              .map(([key, val]) => key),
          },
        })
      ).data;
      console.log(results);
      setTickets(results!);
    })();
  }, [
    from,
    to,
    minTime,
    maxTime,
    minPrice,
    maxPrice,
    selectedAirlines,
    selectedShips,
  ]);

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

  const [widthRef, { width: midWidth, height: midHeight }] = useMeasure();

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
            onSubmit={(inputs) => {}}
            defaultValues={{ homePlanet: from, destinationPlanet: to }}
            isExploreMode={exploreMode}
            onExploreModeChange={setExploreMode}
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
                value={minPrice ?? undefined}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => setMinPrice(x.target.valueAsNumber)}
              ></input>
              <div className="border border-white w-2 h-0"></div>
              <input
                type="number"
                placeholder="max"
                size={5}
                value={maxPrice ?? undefined}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => setMaxPrice(x.target.valueAsNumber)}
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
                value={minTime ?? undefined}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => setMinTime(x.target.valueAsNumber)}
              ></input>
              <div className="border border-white w-2 h-0"></div>
              <input
                type="number"
                placeholder="max"
                size={5}
                value={maxTime ?? undefined}
                className="px-2 min-w-fit flex-1 border border-gray-300 rounded-md bg-black/30 backdrop-blur[6px]"
                onChange={(x) => setMaxTime(x.target.valueAsNumber)}
              ></input>
            </div>
          </div>
          <hr />
          <div className="my-1">
            <h2 className="text-lg font-bold">Ship Type</h2>
            <div className="flex flex-col pl-1">
              {ship_types.map((ship_type) => {
                return (
                  <label>
                    <input
                      type="checkbox"
                      className="accent-indigo-600"
                      name={ship_type}
                      checked={selectedShips[ship_type]}
                      onChange={(x) => {
                        setSelectedShips({
                          ...selectedShips,
                          [ship_type]: x.currentTarget.checked,
                        });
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
              {airlines.map((airline) => {
                return (
                  <label key={airline}>
                    <input
                      type="checkbox"
                      className="accent-indigo-600"
                      name={airline}
                      key={airline}
                      defaultChecked={selectedAirlines[airline]}
                      onChange={(x) => {
                        setSelectedAirlines({
                          ...selectedAirlines,
                          [airline]: x.currentTarget.checked,
                        });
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
            {tickets.map((ticket) => {
              return (
                <div
                  className="border border-gray-400 rounded-sm p-3 bg-black/60 items-center flex"
                  key={ticket.final_cost}
                >
                  <span className="flex-1">{ticket.airline}</span>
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
            <button className="border border-gray-400 rounded-xl py-1 px-3 bg-indigo-600 font-bold mt-5 w-fit mx-auto hover:bg-indigo-700">
              Explore hotels
            </button>
          </div>
          <div className="flex-1 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-[6px] h-fit">
            <h2 className="font-bold text-lg">Rover hire in {to}</h2>
            <p>Don't stop at flights - find deals on wheels, too.</p>
            <div className="rounded-md bg-indigo-600 relative w-full min-w-[16em] min-h-fit p-3 mt-5 hover:bg-indigo-700">
              <img
                src="/rover.webp"
                className="max-w-3/5 min-w-[10em] object-cover"
              />
              <div className="text-right float-right absolute right-3 top-3">
                <p className="">Rover hire from</p>
                <p className="text-sm">₰200 per day</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
