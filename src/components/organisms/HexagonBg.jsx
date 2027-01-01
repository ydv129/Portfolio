"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { loadPolygonShape } from "tsparticles-shape-polygon";
import baseConfig from "@/constants/particles";

export default function HexagonBg() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    document.body.classList.contains("dark"),
  );

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    const observer = new MutationObserver(() => {
      setIsDark(document.body.classList.contains("dark"));
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
    await loadPolygonShape(engine);
  }, []);

  const options = useMemo(
    () => ({
      ...baseConfig,
      fpsLimit: 60,
      particles: {
        ...baseConfig.particles,
        number: {
          value: 7,
          density: { enable: true, value_area: 900 },
        },
        color: {
          value: isDark ? "#e63946" : "#b81d2a",
        },
        opacity: {
          ...baseConfig.particles.opacity,
          value: isDark ? 0.12 : 0.07,
        },
        size: {
          value: 110,
          random: true,
          anim: {
            enable: true,
            speed: 4,
            size_min: 45,
            sync: false,
          },
        },
        move: {
          ...baseConfig.particles.move,
          speed: 2,
        },
      },
    }),
    [isDark],
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <Particles
      id="particles"
      className="particles-css"
      init={particlesInit}
      options={options}
    />
  );
}
