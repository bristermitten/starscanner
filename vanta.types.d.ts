import type * as THREE from "three";

declare module "vanta/dist/vanta.net.min" {
	const NET: (NetParams: NetParams) => NetInstance;
	export default NET;

	interface NetParams {
		el: string;
		THREE: typeof THREE;
		mouseControls: boolean;
		touchControls: boolean;
		gyroControls: boolean;
		minHeight: number;
		minWidth: number;
		xOffset?: number;
		yOffset?: number;
		size?: number;
		backgroundColor?: number;
		scale?: number;
		scaleMobile?: number;
		color?: number;
		points?: number;
		maxDistance?: number;
		spacing?: number;
	}

	export interface NetInstance {
		setOptions: ({
			el,
			mouseControls,
			touchControls,
			gyroControls,
			minHeight,
			minWidth,
			size,
			xOffset,
			yOffset,
			backgroundColor,
		}: Omit<NetParams, "el">) => void;
		resize: () => void;
		destroy: () => void;
	}
}
