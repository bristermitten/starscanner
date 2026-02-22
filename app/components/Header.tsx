import { Link } from "react-router";

export default function Header() {
	return (
		<div className="w-[95dvw] max-h-15 flex border border-white rounded-xl mx-auto mt-5 px-5 pt-2 pb-3 bg-black/10 backdrop-blur-[6px] items-center">
			<Link to="/" className="flex items-center">
				<img
					alt="Starscanner Logo"
					src="/logo.svg"
					className="h-8 invert mr-2 object-cover"
				/>
				<h1 className="text-white font-extrabold text-5xl">Starscanner</h1>
			</Link>
			<nav className="ml-auto flex gap-6 items-center text-sm font-semibold tracking-wider text-white/70">
				<Link to="/" className="hover:text-white transition-colors">
					HOME
				</Link>
				<Link to="/planets" className="hover:text-white transition-colors">
					PLANETS
				</Link>
				<Link to="/stars" className="hover:text-white transition-colors">
					STARS
				</Link>
			</nav>
		</div>
	);
}
