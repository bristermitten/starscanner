import type React from "react";
import type { ReactNode } from "react";

export const BlurredItem: React.FC<{ children: ReactNode }> = ({
	children,
}) => {
	return (
		<div
			className="w-fit px-2"
			style={{
				boxShadow: "0 0 12px 8px rgba(0, 0, 0, 0.6)",
				backgroundColor: "rgba(0, 0, 0, 0.6)",
				borderRadius: "9999px",
			}}
		>
			{children}
		</div>
	);
};
