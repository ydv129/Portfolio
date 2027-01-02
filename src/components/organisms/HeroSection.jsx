"use client";

import React from "react";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { PROFILE_ROLE, PROFILE_URL } from "@/constants/profile";

const ORBIT_LABELS = [
  { name: "React", pos: "md:left-0 md:top-6" },
  { name: "Next.js", pos: "md:right-0 md:top-6" },
  { name: "Python", pos: "md:left-0 md:bottom-6" },
  { name: "Node.js", pos: "md:right-0 md:bottom-6" },
];

export const HeroSection = () => {
  const scrollToWork = () => {
    const target = document.querySelector("section#proyectos");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y - 72, behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-6 pb-8 md:pt-10 md:pb-10"
      id="inicio"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-[20px] md:px-[32px]">
        <div className="relative flex flex-1 flex-col justify-center py-4 md:py-6">
          <h1 className="font-display relative z-10 w-full text-[clamp(52px,16vw,72px)] font-extrabold leading-[0.9] tracking-[-0.03em] md:text-[clamp(72px,11vw,168px)]">
            <span className="block text-left text-[var(--name-color)]">
              NEERAJ
            </span>
            <span className="mt-2 block text-right text-transparent [-webkit-text-stroke:2px_#FF5A4E] md:mt-6">
              YADAV
            </span>
          </h1>

          <div className="relative z-20 mx-auto mt-6 flex flex-col items-center md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2">
            <div className="relative flex h-[240px] w-[240px] items-center justify-center md:h-[320px] md:w-[320px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 90, 78, 0.14) 0%, transparent 66%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full border border-black/10 dark:border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-10 rounded-full border border-dashed border-black/10 dark:border-white/10"
              />

              <div className="scale-[1.4] md:scale-[1.8]">
                <div className="core-breath relative flex h-28 w-28 items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full bg-rosso-corsa/20 blur-xl"
                    aria-hidden="true"
                  />
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    <polygon
                      points="60,6 108,33 108,87 60,114 12,87 12,33"
                      className="fill-light-surface dark:fill-dark-surface"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <polygon
                      points="60,16 98,38 98,82 60,104 22,82 22,38"
                      fill="currentColor"
                      fillOpacity="0.08"
                      stroke="currentColor"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                  </svg>
                  <img
                    src="/favicon.ico"
                    alt="Neeraj Yadav core emblem"
                    className="favicon-rotating absolute h-10 w-10 object-contain"
                  />
                </div>
              </div>

              {ORBIT_LABELS.map((item) => (
                <span
                  key={item.name}
                  aria-hidden="true"
                  className={`pointer-events-none absolute hidden items-center gap-2 rounded-full border border-black/10 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#111113] backdrop-blur-md dark:border-white/15 dark:bg-[#141418]/80 dark:text-[#F5F5F4] md:inline-flex ${item.pos}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A4E]" />
                  <span>{item.name}</span>
                </span>
              ))}
            </div>

            <ul
              aria-label="Core technologies"
              className="mt-4 grid w-full max-w-[260px] grid-cols-2 gap-2.5 md:hidden"
            >
              {ORBIT_LABELS.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#111113] backdrop-blur-md dark:border-white/15 dark:bg-[#141418]/80 dark:text-[#F5F5F4]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#FF5A4E]"
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-20 mt-6 flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <p className="font-display text-[24px] font-semibold text-[var(--name-color)] md:text-[28px]">
              {PROFILE_ROLE}
            </p>
            <p className="text-muted-theme mt-2 max-w-[480px] text-[15px] leading-relaxed md:text-[16px]">
              I build dashboards, APIs and deployed web products with React,
              Next.js and Node.js.
            </p>
            <p className="text-muted-theme mt-3 hidden text-[13px] md:block">
              India / Open to opportunities
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden flex-col items-center gap-1.5 md:flex"
          >
            <span className="h-8 w-px bg-gradient-to-b from-[#FF5A4E] to-transparent" />
          </div>

          <div className="flex w-full flex-col gap-[12px] md:w-auto md:flex-row md:items-center">
            <button
              type="button"
              onClick={scrollToWork}
              className="inline-flex h-[52px] min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FF5A4E] px-7 text-sm font-semibold text-white transition hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 md:w-auto"
            >
              <span>Explore Work</span>
              <MaterialIcon name="arrow_forward" size={18} />
            </button>

            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-black/20 bg-transparent px-7 text-sm font-semibold text-[var(--name-color)] transition hover:border-[#FF5A4E] focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 dark:border-white/20 md:w-auto"
            >
              <MaterialIcon name="code" size={18} />
              <span>GitHub</span>
            </a>
          </div>

          <p className="text-muted-theme text-center text-[13px] md:hidden">
            India / Open to opportunities
          </p>
        </div>
      </div>
    </section>
  );
};
