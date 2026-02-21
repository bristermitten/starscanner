import React from "react";
import {useForm} from "react-hook-form";


type Inputs = {
    homePlanet: string
    destinationPlanet: string
    speciesLifespan?: number
}

export function HomePage() {
    const style: React.CSSProperties = {
        backgroundImage: "url(/space_bg.jpg)",
        backgroundSize: "cover",
        position: "relative"
    }

    const blurOverlay: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        backdropFilter: "blur(1px)",
        pointerEvents: "none"
    }

    const {register, handleSubmit} = useForm<Inputs>();

    const onSubmit = (data: Inputs) => {
        alert(JSON.stringify(data));
        // Handle form submission logic here
    };

    return (
        <main style={style} className="flex h-screen">
            <div style={blurOverlay}></div>
            <div className="text-white flex-1 flex flex-col items-center justify-center relative z-10">
                <h1 className="mt-0 mb-4 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl drop-shadow-lg">Destination:
                    Anywhere in the Universe</h1>
                <h2 className="mb-16 text-lg font-normal text-gray-200 lg:text-xl sm:px-16 xl:px-48 drop-shadow">Starscanner
                    takes you
                    from Alpha Centauri to Zembretta</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full max-w-5xl px-4">
                    <div className="flex gap-6 items-end">
                        <div className="flex-1 flex flex-col">
                            <label htmlFor="homePlanet"
                                   className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Home
                                Planet</label>
                            <input
                                id="homePlanet"
                                type="text"
                                placeholder="Enter home planet"
                                {...register("homePlanet")}
                                className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"/>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <label htmlFor="destinationPlanet"
                                   className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Destination
                                Planet</label>
                            <input
                                id="destinationPlanet"
                                type="text"
                                placeholder="Enter destination planet"
                                {...register("destinationPlanet")}
                                className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"/>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <div className="flex items-center gap-2 mb-3">
                                <label htmlFor="speciesLifespan"
                                       className="text-sm font-semibold text-white uppercase tracking-wider">Species
                                    Lifespan
                                    <span className="ml-2 text-xs text-gray-300 font-normal">(Optional)</span></label>
                                <div className="group relative cursor-help">
                                    <svg className="w-4 h-4 text-gray-300 hover:text-white transition-colors"
                                         fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd"
                                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                              clipRule="evenodd"/>
                                    </svg>
                                    <div
                                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded-lg py-2 px-3 w-max border border-gray-700 z-10">
                                        We'll only route you to places you can reach in your lifetime!
                                        <div
                                            className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                                    </div>
                                </div>
                            </div>
                            <input
                                id="speciesLifespan"
                                type="number"
                                placeholder="How long does your species live?"
                                {...register("speciesLifespan", {valueAsNumber: true})}
                                className="px-6 py-4 text-lg border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all"/>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-400">
                        Search
                    </button>
                </form>
            </div>
        </main>
    );
}