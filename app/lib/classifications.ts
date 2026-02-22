type BadgeColors = {
	bg: string;
	text: string;
	border: string;
};

type Classification = {
	label: string;
	colors: BadgeColors;
};

export function getPlanetType(
	pl_rade: number | null | undefined,
): Classification | null {
	if (pl_rade == null) return null;
	if (pl_rade < 1.25)
		return {
			label: "Rocky",
			colors: {
				bg: "bg-amber-500/20",
				text: "text-amber-300",
				border: "border-amber-500/30",
			},
		};
	if (pl_rade < 2)
		return {
			label: "Super-Earth",
			colors: {
				bg: "bg-green-500/20",
				text: "text-green-300",
				border: "border-green-500/30",
			},
		};
	if (pl_rade < 6)
		return {
			label: "Neptune-like",
			colors: {
				bg: "bg-cyan-500/20",
				text: "text-cyan-300",
				border: "border-cyan-500/30",
			},
		};
	return {
		label: "Gas Giant",
		colors: {
			bg: "bg-purple-500/20",
			text: "text-purple-300",
			border: "border-purple-500/30",
		},
	};
}

export function getTempZone(
	pl_eqt: number | null | undefined,
): Classification | null {
	if (pl_eqt == null) return null;
	if (pl_eqt < 200)
		return {
			label: "Frozen",
			colors: {
				bg: "bg-blue-500/20",
				text: "text-blue-300",
				border: "border-blue-500/30",
			},
		};
	if (pl_eqt < 400)
		return {
			label: "Cool",
			colors: {
				bg: "bg-teal-500/20",
				text: "text-teal-300",
				border: "border-teal-500/30",
			},
		};
	if (pl_eqt < 700)
		return {
			label: "Temperate",
			colors: {
				bg: "bg-yellow-500/20",
				text: "text-yellow-300",
				border: "border-yellow-500/30",
			},
		};
	return {
		label: "Scorching",
		colors: {
			bg: "bg-red-500/20",
			text: "text-red-300",
			border: "border-red-500/30",
		},
	};
}

const SPECTRAL_COLORS: Record<string, BadgeColors> = {
	M: { bg: "bg-red-500/20", text: "text-red-300", border: "border-red-500/30" },
	K: {
		bg: "bg-orange-500/20",
		text: "text-orange-300",
		border: "border-orange-500/30",
	},
	G: {
		bg: "bg-yellow-500/20",
		text: "text-yellow-300",
		border: "border-yellow-500/30",
	},
	F: {
		bg: "bg-gray-300/20",
		text: "text-gray-200",
		border: "border-gray-300/30",
	},
	A: {
		bg: "bg-blue-400/20",
		text: "text-blue-300",
		border: "border-blue-400/30",
	},
	B: {
		bg: "bg-blue-500/20",
		text: "text-blue-300",
		border: "border-blue-500/30",
	},
	O: {
		bg: "bg-violet-500/20",
		text: "text-violet-300",
		border: "border-violet-500/30",
	},
};

export function getSpectralColor(
	st_spectype: string | null | undefined,
): BadgeColors | null {
	if (!st_spectype) return null;
	const letter = st_spectype[0].toUpperCase();
	return SPECTRAL_COLORS[letter] ?? null;
}

export function getSystemLabel(
	sy_snum: number | null | undefined,
): string | null {
	if (sy_snum == null || sy_snum < 2) return null;
	if (sy_snum === 2) return "Binary System";
	if (sy_snum === 3) return "Triple System";
	return `${sy_snum}-Star System`;
}
