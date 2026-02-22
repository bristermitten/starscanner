import type React from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref to attach to an element and a boolean indicating whether
 * the element has entered the viewport.
 * Once the element enters the viewpoint, the observer disconnects and `shouldLoad` remains true
 */
export function useLazyLoad<T extends HTMLElement = HTMLDivElement>(
	rootMargin = "400px",
): { ref: React.RefObject<T | null>; shouldLoad: boolean } {
	const ref = useRef<T>(null);
	const [shouldLoad, setShouldLoad] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					setShouldLoad(true);
					observer.disconnect();
				}
			},
			{ rootMargin },
		);

		observer.observe(element);
		return () => observer.disconnect();
	}, [rootMargin]);

	return { ref, shouldLoad };
}
