export function UnservicedPlanetPage() {
	return (
		<main className="flex h-screen w-full overflow-hidden bg-black">
			<div className="flex w-full h-full items-center justify-center">
				<div className="text-center px-6 max-w-3xl">
					<h1
						className="text-5xl md:text-6xl lg:text-7xl font-black tracking-widest mb-4 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg"
						style={{
							textShadow:
								"0 0 40px rgba(249, 115, 22, 0.5), 0 0 80px rgba(239, 68, 68, 0.3)",
						}}
					>
						NO JOURNEYS AVAILABLE TO THIS PLANET
					</h1>
					<div className="h-1 w-32 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto mb-8 rounded-full" />
					<p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto">
						This world lies beyond our navigation network. Explore other planets
						in our directory or check back later for new routes.
					</p>
					<div className="mt-10 flex gap-4 justify-center">
						<a
							href="/"
							className="px-8 py-3 border-2 border-white/40 hover:border-white/80 text-white font-bold rounded-lg transition-all hover:bg-white/10"
						>
							Keep Exploring
						</a>
					</div>
				</div>
			</div>
		</main>
	);
}
