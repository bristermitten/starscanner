import {type Planet, searchPlanets} from "~/client/gen";
import {useEffect, useState} from "react";

type PlanetPageProps = {
    planet: Planet;
};

export function PlanetPage({planet}: PlanetPageProps) {
    return (
        <main className="flex h-screen w-full overflow-hidden">
            <div className="flex w-full h-full">
                <div className="w-1/3 flex items-start justify-start pt-12 pl-12">
                    <div className="rounded-xl bg-white/10 backdrop-blur-sm px-6 py-4 text-white shadow-lg">
                        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                            {planet.pl_name}
                        </h1>
                    </div>
                </div>

                <div className="w-2/3 flex items-start justify-start pt-12 pr-12">
                    <div
                        className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white shadow-xl">
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-gray-200 mb-2">
                            Planet ID: {planet.hostname}
                        </h2>
                        <h3 className="text-xl font-semibold uppercase tracking-wider text-gray-200 mb-4">
                            Description
                        </h3>
                        <p className="text-lg leading-relaxed text-gray-100">
                            {planet.pl_name}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
