import { Link } from "react-router";

export default function Header() {
	return (
		<Link to={"/"}>
			<div className="w-[95dvw] max-h-15 flex border border-white rounded-xl mx-auto mt-5 px-5 pt-2 pb-3 bg-black/10 backdrop-blur-[6px] items-center">
				<img
					alt="Starscanner Logo"
					src="/logo.svg"
					className="h-8 invert mr-2 object-cover"
				/>
				<h1 className="text-white font-extrabold text-5xl">Starscanner</h1>
			</div>
		</Link>
	);
}
