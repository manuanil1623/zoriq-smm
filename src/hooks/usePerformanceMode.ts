import { useEffect, useState } from "react";

interface PerformanceMode {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  enable3D: boolean;
}

/**
 * Detects viewport size, WebGL support, and prefers-reduced-motion
 * so 3D scenes gracefully degrade on mobile or low-power devices.
 */
export function usePerformanceMode(): PerformanceMode {
  const [state, setState] = useState<PerformanceMode>(() => ({
    isMobile: false,
    prefersReducedMotion: false,
    enable3D: true,
  }));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkWebGL = (): boolean => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
      } catch {
        return false;
      }
    };

    const update = () => {
      const mobile = window.innerWidth < 768;
      const reduced = mediaQuery.matches;
      const hasWebGL = checkWebGL();
      // Keep full R3F 3D active on desktop/tablet when WebGL is available and reduced-motion is off
      setState({
        isMobile: mobile,
        prefersReducedMotion: reduced,
        enable3D: hasWebGL && !reduced && !mobile,
      });
    };

    update();
    window.addEventListener("resize", update);
    mediaQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  return state;
}
