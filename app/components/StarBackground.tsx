import { type ReactNode, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import NET, { type NetInstance } from "vanta/dist/vanta.net.min";

export const StarBackground = ({ children }: { children: ReactNode }) => {
  const [vantaEffect, setVantaEffect] = useState<NetInstance | null>(null);
  const bgRef = useRef(null);
  useEffect(() => {
    if (!vantaEffect && bgRef.current) {
      setVantaEffect(
        NET({
          el: bgRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0xffffff,
          backgroundColor: 0x0,
          points: 20.0,
          maxDistance: 10.0,
          spacing: 12.0,
        }),
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);
  return (
    <>
      <div ref={bgRef} className="fixed inset-0 w-full h-full" />
      <div className="relative">{children}</div>
    </>
  );
};
