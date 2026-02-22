import { Link } from "react-router";
import type { Planet } from "~/client/gen";
import { Badge } from "~/components/Badge";
import Header from "~/components/Header";
import { usePlanetDescription } from "~/hooks/usePlanetDescription";
import {
  getPlanetType,
  getSystemLabel,
  getTempZone,
} from "~/lib/classifications";

type PlanetPageProps = {
  planet: Planet;
  homePlanet?: string | null;
};

export function PlanetPage({ planet, homePlanet }: PlanetPageProps) {
  const { data: description = [], isLoading } = usePlanetDescription(
    planet.pl_name ?? undefined,
  );

  const planetType = getPlanetType(planet.pl_rade);
  const tempZone = getTempZone(planet.pl_eqt);
  const systemLabel = getSystemLabel(planet.sy_snum);

  const origin = homePlanet || "Earth";

  return (
    <main className="flex h-screen w-full overflow-hidden">
      <div>
        <Header />
        <div className="flex w-full h-full gap-8">
          <div className="flex-1 flex flex-col items-start justify-start pt-12 pl-12 gap-6 overflow-y-auto pb-12">
            <div className="border border-white rounded-xl bg-black/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {planet.pl_name}
              </h1>
              {(planetType || tempZone || systemLabel) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {planetType && (
                    <Badge colors={planetType.colors}>{planetType.label}</Badge>
                  )}
                  {tempZone && (
                    <Badge colors={tempZone.colors}>{tempZone.label}</Badge>
                  )}
                  {systemLabel && <Badge preset="pink">{systemLabel}</Badge>}
                </div>
              )}
            </div>
            <div className="rounded-xl border border-white bg-black/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg w-full">
              <div className="space-y-2 text-sm font-semibold tracking-wider text-gray-200">
                {planet.hostname && (
                  <p>
                    HOST STELLAR SYSTEM:{" "}
                    <Link
                      to={`/star/${planet.hostname}`}
                      className="text-white font-bold underline decoration-white/40 hover:decoration-white transition-colors"
                    >
                      {planet.hostname}
                    </Link>
                  </p>
                )}
                {planet.pl_orbper && (
                  <p>
                    ORBITAL PERIOD:{" "}
                    <span className="text-white font-bold">
                      {planet.pl_orbper} days
                    </span>
                  </p>
                )}
                {planet.pl_rade && (
                  <p>
                    RADIUS:{" "}
                    <span className="text-white font-bold">
                      {planet.pl_rade} × Earth
                    </span>
                  </p>
                )}
                {planet.pl_masse && (
                  <p>
                    MASS:{" "}
                    <span className="text-white font-bold">
                      {planet.pl_masse} × Earth
                    </span>
                  </p>
                )}
                {planet.pl_eqt && (
                  <p>
                    TEMP:{" "}
                    <span className="text-white font-bold">
                      {planet.pl_eqt} K
                    </span>
                  </p>
                )}
                {planet.sy_dist && (
                  <p>
                    DISTANCE:{" "}
                    <span className="text-white font-bold">
                      {planet.sy_dist} pc
                    </span>
                  </p>
                )}
              </div>
            </div>
            <Link
              to={`/results?src=${encodeURIComponent(origin)}&to=${encodeURIComponent(planet.pl_name ?? "")}`}
              className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-4 text-white font-bold text-center shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group shrink-0"
            >
              <span>BOOK JOURNEY FROM {origin.toUpperCase()}</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>

          <div className="flex-2 flex flex-col items-start justify-start pt-12 pr-12 gap-6 overflow-y-auto pb-12">
            <div className="w-full rounded-2xl border border-white bg-black/10 backdrop-blur-sm p-8 text-white shadow-xl">
              <h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
                Description
              </h3>
              <div className="text-lg leading-relaxed text-gray-100">
                {isLoading
                  ? "Loading Description..."
                  : description.map((x) => {
                      return <div className="mb-5">{x}</div>;
                    })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
