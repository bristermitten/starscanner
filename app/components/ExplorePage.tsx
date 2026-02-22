import { Fieldset, Legend } from "@headlessui/react";
import type React from "react";
import { useEffect, useMemo, useState } from "react";
import type { PlanetQuery } from "~/client/client";
import { BlurredItem } from "~/components/BlurredItem";

const STAR_TYPES = [
  {
    key: "M",
    label: "Red Dwarf",
    color: "bg-red-500",
    border: "border-red-400",
    glow: "shadow-red-500/40",
  },
  {
    key: "K",
    label: "Orange",
    color: "bg-orange-400",
    border: "border-orange-300",
    glow: "shadow-orange-400/40",
  },
  {
    key: "G",
    label: "Sun-like",
    color: "bg-yellow-300",
    border: "border-yellow-200",
    glow: "shadow-yellow-300/40",
  },
  {
    key: "F",
    label: "White",
    color: "bg-white",
    border: "border-gray-200",
    glow: "shadow-white/40",
  },
  {
    key: "A",
    label: "Blue-White",
    color: "bg-blue-300",
    border: "border-blue-200",
    glow: "shadow-blue-300/40",
  },
] as const;

const TEMP_BUCKETS = [
  { key: "frozen", label: "Frozen", range: "Below 200K" },
  { key: "cool", label: "Cool", range: "200–400K" },
  { key: "warm", label: "Temperate", range: "400–700K" },
  { key: "scorching", label: "Scorching", range: "Above 700K" },
] as const;

const PLANET_TYPES = [
  {
    key: "terrestrial",
    label: "Rocky",
    desc: "Solid surface, Earth-sized or smaller",
  },
  {
    key: "superearth",
    label: "Super-Earth",
    desc: "Bigger than Earth, still solid",
  },
  {
    key: "neptunian",
    label: "Neptune-like",
    desc: "Thick atmosphere, icy core",
  },
  { key: "giant", label: "Gas Giant", desc: "Massive, no solid surface" },
] as const;

const SYSTEM_SIZES = [
  { key: "solo", label: "Solo Planet", desc: "1 planet" },
  { key: "small", label: "Small System", desc: "2–3 planets" },
  { key: "busy", label: "Busy System", desc: "4+ planets" },
] as const;

const STAR_COUNTS = [
  { key: "single", label: "Single Star", desc: "1 star" },
  { key: "binary", label: "Binary+", desc: "2+ stars" },
] as const;

const ORBIT_TYPES = [
  { key: "circular", label: "Stable Orbit", desc: "Predictable seasons" },
  { key: "elliptical", label: "Wild Orbit", desc: "Extreme seasons" },
] as const;

const GRAVITY_LEVELS = [
  { key: "low", label: "Floaty", desc: "Less than half Earth's" },
  { key: "moderate", label: "Moderate", desc: "Around Earth-like" },
  { key: "heavy", label: "Heavy", desc: "Up to 3x Earth's" },
  { key: "crushing", label: "Crushing", desc: "Over 3x Earth's" },
] as const;

type StarTypeKey = (typeof STAR_TYPES)[number]["key"];
type TempBucketKey = (typeof TEMP_BUCKETS)[number]["key"];
type PlanetTypeKey = (typeof PLANET_TYPES)[number]["key"];
type SystemSizeKey = (typeof SYSTEM_SIZES)[number]["key"];
type StarCountKey = (typeof STAR_COUNTS)[number]["key"];
type OrbitTypeKey = (typeof ORBIT_TYPES)[number]["key"];
type GravityLevelKey = (typeof GRAVITY_LEVELS)[number]["key"];

export type ExploreFilters = {
  starTypes: StarTypeKey[];
  tempBuckets: TempBucketKey[];
  planetTypes: PlanetTypeKey[];
  systemSizes: SystemSizeKey[];
  starCounts: StarCountKey[];
  orbitTypes: OrbitTypeKey[];
  gravityLevels: GravityLevelKey[];
};

// Ranges for each temperature bucket
const TEMP_RANGES: Record<TempBucketKey, [number, number]> = {
  frozen: [0, 200],
  cool: [200, 400],
  warm: [400, 700],
  scorching: [700, 100_000],
};

// Ranges for each planet type, in Earth radii
const RADE_RANGES: Record<PlanetTypeKey, [number, number]> = {
  terrestrial: [0, 1.25],
  superearth: [1.25, 2],
  neptunian: [2, 6],
  giant: [6, 100],
};

// Ranges for number of planets in the system
const PNUM_RANGES: Record<SystemSizeKey, [number, number]> = {
  solo: [1, 1],
  small: [2, 3],
  busy: [4, 100],
};

// Ranges for number of stars in the system
const SNUM_RANGES: Record<StarCountKey, [number, number]> = {
  single: [1, 1],
  binary: [2, 100],
};

// ranges for surface gravity in m/s^2
const GRAVITY_RANGES: Record<GravityLevelKey, [number, number]> = {
  low: [0, 4.9],
  moderate: [4.9, 14.7],
  heavy: [14.7, 29.4],
  crushing: [29.4, 1000],
};

// Ranges for orbital eccentricity
const ECCEN_RANGES: Record<OrbitTypeKey, [number, number]> = {
  circular: [0, 0.1],
  elliptical: [0.1, 1],
};

// Merge multiple ranges into a single encompassing range
function mergeRanges(ranges: [number, number][]): [number, number] | undefined {
  if (ranges.length === 0) return undefined;
  return [
    Math.min(...ranges.map((r) => r[0])),
    Math.max(...ranges.map((r) => r[1])),
  ];
}

export function filtersToQuery(filters: ExploreFilters): PlanetQuery {
  const query: PlanetQuery = {};

  // Star spectral type uses an exact match so we can only support filtering one at a time
  // if multiple are selected we can just let client handle it
  if (filters.starTypes.length === 1) {
    query.st_spectype = filters.starTypes[0];
  }

  const eqtRanges = filters.tempBuckets.map((k) => TEMP_RANGES[k]);
  const eqt = mergeRanges(eqtRanges);
  if (eqt) query.pl_eqt = eqt;

  const radeRanges = filters.planetTypes.map((k) => RADE_RANGES[k]);
  const rade = mergeRanges(radeRanges);
  if (rade) query.pl_rade = rade;

  const pnumRanges = filters.systemSizes.map((k) => PNUM_RANGES[k]);
  const pnum = mergeRanges(pnumRanges);
  if (pnum) query.sy_pnum = pnum;

  const snumRanges = filters.starCounts.map((k) => SNUM_RANGES[k]);
  const snum = mergeRanges(snumRanges);
  if (snum) query.sy_snum = snum;

  const gravRanges = filters.gravityLevels.map((k) => GRAVITY_RANGES[k]);
  const grav = mergeRanges(gravRanges);
  if (grav) query.gravity = grav;

  const eccenRanges = filters.orbitTypes.map((k) => ECCEN_RANGES[k]);
  const eccen = mergeRanges(eccenRanges);
  if (eccen) query.pl_orbeccen = eccen;

  return query;
}

type Tagline = { text: string; sub?: string };

function getTaglines(filters: ExploreFilters): Tagline[] {
  const lines: Tagline[] = [];
  const {
    starTypes,
    tempBuckets,
    planetTypes,
    gravityLevels,
    starCounts,
    orbitTypes,
    systemSizes,
  } = filters;

  if (tempBuckets.includes("scorching"))
    lines.push({
      text: "Our ships are fitted with military-grade heat shields for your protection",
      sub: "Suncream still recommended",
    });

  if (gravityLevels.includes("crushing"))
    lines.push({
      text: "Starplanner™ is not responsible for any gravity-related side-effects. Know your limits.",
    });
  if (gravityLevels.includes("low") && !gravityLevels.includes("crushing"))
    lines.push({
      text: "Children and adults alike will love the peaceful floating!",
      sub: "Zero-gravity yoga classes available for an extra cost.",
    });

  if (orbitTypes.includes("elliptical") && !orbitTypes.includes("circular"))
    lines.push({
      text: "Elliptical orbits can lead to extreme seasonal changes",
      sub: "We recommend packing for all seasons",
    });

  if (starCounts.includes("binary") && !starCounts.includes("single"))
    lines.push({
      text: "Double the sunsets, perfect for romantic getaways.",
      sub: "Our Bistellar Navigation Fee applies to multi-star systems",
    });

  if (
    systemSizes.includes("solo") &&
    !systemSizes.includes("small") &&
    !systemSizes.includes("busy")
  )
    lines.push({
      text: "Just you and the void",
      sub: "Perfect for solo or intimate getaways.",
    });

  if (systemSizes.includes("busy"))
    lines.push({
      text: "Multiple planets in one trip!",
      sub: "Inter-planetary hopper passes sold separately.",
    });

  if (planetTypes.includes("giant") && !planetTypes.includes("terrestrial"))
    lines.push({
      text: "Surface landings not guaranteed on gas giants",
    });

  const totalSelected =
    starTypes.length +
    tempBuckets.length +
    planetTypes.length +
    gravityLevels.length +
    starCounts.length +
    orbitTypes.length +
    systemSizes.length;
  if (totalSelected === 0)
    lines.push({
      text: "Pick some criteria!",
      sub: "Other travel companies will read your mind, we prefer to do it the old fashioned way. That's the Starplanner\u2122 Difference.",
    });
  if (totalSelected >= 15)
    lines.push({
      text: "Happy with anything?",
      sub: "We'll search every corner of the galaxy to find the perfect destination for you",
    });

  if (lines.length === 0) {
    lines.push({
      text: "Great choice! We have plenty of options matching your criteria.",
    });
  }
  return lines;
}

/**
 * Warnings for cross-category combinations that are physically unlikely or impossible
 */
function getWarnings(filters: ExploreFilters): string[] {
  const warnings: string[] = [];
  const { planetTypes, gravityLevels, tempBuckets, starTypes } = filters;

  if (
    planetTypes.length > 0 &&
    planetTypes.every((p) => p === "giant") &&
    gravityLevels.length > 0 &&
    gravityLevels.every((g) => g === "low")
  )
    warnings.push(
      "Gas giants are too massive for low gravity. You won't find any results with that combo.",
    );

  if (
    planetTypes.length > 0 &&
    planetTypes.every((p) => p === "terrestrial") &&
    gravityLevels.length > 0 &&
    gravityLevels.every((g) => g === "crushing")
  )
    warnings.push(
      "Rocky planets almost never have crushing gravity, you may get very few results",
    );

  if (
    starTypes.length > 0 &&
    starTypes.every((s) => s === "A" || s === "F") &&
    tempBuckets.length > 0 &&
    tempBuckets.every((t) => t === "frozen")
  )
    warnings.push(
      "Bright stars make frozen planets rare. Consider including cooler stars or other temperature ranges for more options",
    );

  return warnings;
}

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-semibold text-white uppercase tracking-wider">
    {children}
  </span>
);

type ChipOption = { key: string; label: string; desc?: string; range?: string };

const ChipGroup = <T extends string>({
  options,
  selected,
  onToggle,
  activeColor = "border-purple-400 bg-purple-500/20 shadow-md shadow-purple-500/20",
}: {
  options: readonly ChipOption[];
  selected: T[];
  onToggle: (key: T) => void;
  activeColor?: string;
}) => (
  <div className="flex gap-2 flex-wrap">
    {options.map((opt) => {
      const active = selected.includes(opt.key as T);
      return (
        <button
          key={opt.key}
          type="button"
          onClick={() => onToggle(opt.key as T)}
          className={`flex flex-col px-3 py-1.5 rounded-lg border transition-all text-sm text-left
						${active ? activeColor : "border-white/20 bg-white/5 hover:bg-white/10"}`}
        >
          <span className="text-white">{opt.label}</span>
          {(opt.desc || opt.range) && (
            <span className="text-gray-400 text-xs">
              {opt.desc || opt.range}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

export const ExplorePage: React.FC<{
  onChange?: (query: PlanetQuery, filters: ExploreFilters) => void;
}> = ({ onChange }) => {
  const [starTypes, setStarTypes] = useState<StarTypeKey[]>([]);
  const [tempBuckets, setTempBuckets] = useState<TempBucketKey[]>([]);
  const [planetTypes, setPlanetTypes] = useState<PlanetTypeKey[]>([]);
  const [systemSizes, setSystemSizes] = useState<SystemSizeKey[]>([]);
  const [starCounts, setStarCounts] = useState<StarCountKey[]>([]);
  const [orbitTypes, setOrbitTypes] = useState<OrbitTypeKey[]>([]);
  const [gravityLevels, setGravityLevels] = useState<GravityLevelKey[]>([]);

  const toggle = <T,>(arr: T[], item: T, setArr: (v: T[]) => void) => {
    setArr(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const filters = useMemo<ExploreFilters>(
    () => ({
      starTypes,
      tempBuckets,
      planetTypes,
      systemSizes,
      starCounts,
      orbitTypes,
      gravityLevels,
    }),
    [
      starTypes,
      tempBuckets,
      planetTypes,
      systemSizes,
      starCounts,
      orbitTypes,
      gravityLevels,
    ],
  );

  const taglines = useMemo(() => getTaglines(filters), [filters]);
  const warnings = useMemo(() => getWarnings(filters), [filters]);

  useEffect(() => {
    onChange?.(filtersToQuery(filters), filters);
  }, [filters, onChange]);

  return (
    <div>
      <BlurredItem>
        <Fieldset>
          <div className="flex items-baseline gap-2 mb-2">
            <Legend className="text-white font-semibold text-sm">
              What are you looking for?
            </Legend>
            <p className="text-xs text-gray-500">
              Pick options to filter. Results match at least one per category.
            </p>
          </div>

          <div className="min-h-4 mb-3">
            {taglines.length > 0 && (
              <p className="text-xs italic text-purple-300/80">
                {taglines[0].text}
                {taglines[0].sub && (
                  <span className="text-gray-500 ml-1.5">
                    {taglines[0].sub}
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3">
            <div className="space-y-1">
              <SectionLabel>Star Colour</SectionLabel>
              <div className="flex gap-2 flex-wrap">
                {STAR_TYPES.map((star) => {
                  const active = starTypes.includes(star.key);
                  return (
                    <button
                      key={star.key}
                      type="button"
                      onClick={() => toggle(starTypes, star.key, setStarTypes)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-sm
										${
                      active
                        ? `${star.border} bg-white/15 shadow-md ${star.glow}`
                        : "border-white/20 bg-white/5 hover:bg-white/10"
                    }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${star.color}`} />
                      <span className="text-white">{star.label}</span>
                      <span className="text-gray-400 text-[10px]">
                        ({star.key})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Temperature */}
            <div className="space-y-1">
              <SectionLabel>Temperature</SectionLabel>
              <ChipGroup
                options={TEMP_BUCKETS}
                selected={tempBuckets}
                onToggle={(k) => toggle(tempBuckets, k, setTempBuckets)}
              />
            </div>

            {/* Planet Size */}
            <div className="space-y-1">
              <SectionLabel>Planet Size</SectionLabel>
              <ChipGroup
                options={PLANET_TYPES}
                selected={planetTypes}
                onToggle={(k) => toggle(planetTypes, k, setPlanetTypes)}
                activeColor="border-blue-400 bg-blue-500/20 shadow-md shadow-blue-500/20"
              />
            </div>

            {/* Gravity */}
            <div className="space-y-1">
              <SectionLabel>Surface Gravity</SectionLabel>
              <ChipGroup
                options={GRAVITY_LEVELS}
                selected={gravityLevels}
                onToggle={(k) => toggle(gravityLevels, k, setGravityLevels)}
                activeColor="border-emerald-400 bg-emerald-500/20 shadow-md shadow-emerald-500/20"
              />
            </div>

            {/* Number of Stars */}
            <div className="space-y-1">
              <SectionLabel>Number of Stars</SectionLabel>
              <ChipGroup
                options={STAR_COUNTS}
                selected={starCounts}
                onToggle={(k) => toggle(starCounts, k, setStarCounts)}
                activeColor="border-orange-400 bg-orange-500/20 shadow-md shadow-orange-500/20"
              />
            </div>

            {/* System Size */}
            <div className="space-y-1">
              <SectionLabel>System Size</SectionLabel>
              <ChipGroup
                options={SYSTEM_SIZES}
                selected={systemSizes}
                onToggle={(k) => toggle(systemSizes, k, setSystemSizes)}
                activeColor="border-amber-400 bg-amber-500/20 shadow-md shadow-amber-500/20"
              />
            </div>

            {/* Orbit Type */}
            <div className="space-y-1">
              <SectionLabel>Orbit Shape</SectionLabel>
              <ChipGroup
                options={ORBIT_TYPES}
                selected={orbitTypes}
                onToggle={(k) => toggle(orbitTypes, k, setOrbitTypes)}
                activeColor="border-cyan-400 bg-cyan-500/20 shadow-md shadow-cyan-500/20"
              />
            </div>
          </div>

          {/* Warnings for impossible combos */}
          <div className="mt-5 min-h-10">
            {warnings.length > 0 && (
              <div className="mt-5 space-y-2">
                {warnings.map((w) => (
                  <div
                    key={w}
                    className="flex items-start gap-2 text-amber-400 text-xs bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2"
                  >
                    <span className="shrink-0 mt-0.5">⚠</span>
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Fieldset>
      </BlurredItem>
    </div>
  );
};
