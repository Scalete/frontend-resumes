import { useEffect, useRef, useState } from "react";
import {
  DESKTOP_ORBIT_FLATTENING,
  MAX_ORBIT_RADIUS,
  MOBILE_ORBIT_FLATTENING,
  SYSTEM_VERTICAL_PADDING,
  SYSTEM_WIDTH,
  TABLET_ORBIT_FLATTENING,
} from "@solar-system/core";

type SystemLayout = {
  scaleFactor: number;
  orbitFlattening: number;
};

export function useSystemLayout() {
  const containerRef = useRef<HTMLElement>(null);

  const [systemLayout, setSystemLayout] = useState<SystemLayout | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;

      let orbitFlattening = DESKTOP_ORBIT_FLATTENING;

      if (width < 640) {
        orbitFlattening = MOBILE_ORBIT_FLATTENING;
      } else if (width < 1024) {
        orbitFlattening = TABLET_ORBIT_FLATTENING;
      }

      const systemHeight =
        MAX_ORBIT_RADIUS * 2 * orbitFlattening + SYSTEM_VERTICAL_PADDING;

      const widthScale = width / SYSTEM_WIDTH;
      const heightScale = height / systemHeight;

      const scaleFactor = Math.min(widthScale, heightScale, 1);

      setSystemLayout({
        scaleFactor,
        orbitFlattening,
      });
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { containerRef, systemLayout };
}
