"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { loadImageShape } from "tsparticles-shape-image";
import { SKILL_GROUPS } from "@/data/skills";

const FLOATING_IMAGES = SKILL_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    src: item.icon,
    width: 20,
    height: 20,
  })),
);

export default function HeroParticles() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
    await loadImageShape(engine);
  }, []);

  const particleOptions = useMemo(
    () => ({
      fpsLimit: 60,
      background: { color: "transparent" },
      fullScreen: { enable: false },
      particles: {
        move: {
          enable: true,
          speed: 1.4,
          outModes: {
            bottom: "out",
            left: "out",
            right: "out",
            top: "out",
          },
        },
        number: {
          density: { enable: true },
          value: 18,
        },
        opacity: {
          random: { enable: true },
          value: { min: 0.15, max: 0.75 },
        },
        rotate: {
          random: { enable: true },
          animation: { enable: true, speed: 4 },
          direction: "random",
        },
        shape: {
          type: "image",
          options: {
            image: FLOATING_IMAGES,
          },
        },
        size: { value: 28 },
      },
    }),
    [],
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="particles-2-css"
      options={particleOptions}
    />
  );
}
