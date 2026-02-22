import type { ReactNode } from "react";

type BadgeColors = {
	bg: string;
	text: string;
	border: string;
};

const PRESET_COLORS = {
	pink: {
		bg: "bg-pink-500/20",
		text: "text-pink-300",
		border: "border-pink-500/30",
	},
	blue: {
		bg: "bg-blue-500/20",
		text: "text-blue-300",
		border: "border-blue-500/30",
	},
	yellow: {
		bg: "bg-yellow-500/20",
		text: "text-yellow-300",
		border: "border-yellow-500/30",
	},
} as const;

type BadgeProps = {
	children: ReactNode;
	colors?: BadgeColors;
	preset?: keyof typeof PRESET_COLORS;
};

export function Badge({ children, colors, preset }: BadgeProps) {
	const c = colors ?? (preset ? PRESET_COLORS[preset] : PRESET_COLORS.blue);
	return (
		<span
			className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text} border ${c.border}`}
		>
			{children}
		</span>
	);
}
