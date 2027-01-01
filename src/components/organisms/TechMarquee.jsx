"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { SKILL_GROUPS } from "@/data/skills";
import { handleSpotlightMove } from "@/utils/spotlight";

const ROW_ONE = SKILL_GROUPS[0].items.map((item) => ({
  ...item,
  layer: "Front-End",
}));

const ROW_TWO = [
  ...SKILL_GROUPS[1].items.map((item) => ({ ...item, layer: "Back-End" })),
  ...SKILL_GROUPS[2].items.map((item) => ({ ...item, layer: "Tooling" })),
];

const BENTO_CARDS = [
  {
    id: "ui-runtime",
    cat: "frontend",
    span: "md:col-span-2",
    eyebrow: "UI RUNTIME",
    title: "React, Next.js & UI",
    description:
      "Component-driven interfaces with App Router SSR and zero-jank rendering.",
    visual: "radar",
  },
  {
    id: "data-layer",
    cat: "backend",
    span: "md:col-span-2",
    eyebrow: "DATA LAYER",
    title: "PostgreSQL, MySQL & Mongo",
    description:
      "Relational integrity paired with flexible document storage and Sequelize.",
    visual: "cluster",
  },
  {
    id: "type-safety",
    cat: "frontend",
    span: "md:col-span-2",
    eyebrow: "TYPE SAFETY & BACKEND",
    title: "TypeScript, Python & APIs",
    description:
      "Predictable data contracts from Python and Node.js endpoints to frontend state.",
    visual: "pills",
  },
  {
    id: "motion-pipeline",
    cat: "frontend",
    span: "md:col-span-3",
    eyebrow: "60FPS PIPELINE",
    title: "GSAP, Framer Motion & Canvas",
    description:
      "GPU-composited scroll choreography and hexagonal particle canvases.",
    visual: "trace",
  },
  {
    id: "dx-workflow",
    cat: "tools",
    span: "md:col-span-3",
    eyebrow: "WORKFLOW & TOOLS",
    title: "Figma, Git & Modern Styling",
    description:
      "Design-to-code handoffs with Tailwind CSS, Sass, Photoshop, and Git.",
    visual: "code",
  },
];

const BentoVisual = ({ type }) => {
  if (type === "radar") {
    return (
      <div className="relative mt-6 flex h-24 items-center justify-center">
        <div className="absolute h-24 w-24 rounded-full border border-light-outline/60 dark:border-dark-outline" />
        <div className="absolute h-16 w-16 rounded-full border border-light-outline/80 dark:border-dark-outline" />
        <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-dark-primary/50 bg-rosso-corsa/15 text-light-primary dark:text-dark-primary">
          <MaterialIcon name="deployed_code" size={19} />
        </span>
      </div>
    );
  }

  if (type === "cluster") {
    return (
      <div className="mt-6 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-sm border border-light-outline bg-light-surface-alt dark:border-dark-outline dark:bg-dark-surface-alt" />
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-dark-primary/50 bg-rosso-corsa/15 text-light-primary dark:text-dark-primary">
            <MaterialIcon name="storage" size={15} />
          </span>
          <span className="h-7 w-7 rounded-sm border border-light-outline bg-light-surface-alt dark:border-dark-outline dark:bg-dark-surface-alt" />
        </div>
        <div className="flex items-center gap-6">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-light-outline bg-light-surface-alt text-light-primary dark:border-dark-outline dark:bg-dark-surface-alt dark:text-dark-primary">
            <MaterialIcon name="memory" size={15} />
          </span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-light-outline bg-light-surface-alt text-light-primary dark:border-dark-outline dark:bg-dark-surface-alt dark:text-dark-primary">
            <MaterialIcon name="hub" size={15} />
          </span>
        </div>
      </div>
    );
  }

  if (type === "pills") {
    return (
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2.5 rounded-sm border border-dark-primary/40 bg-light-surface-alt px-3 py-2 text-xs font-semibold dark:bg-dark-background">
          <span className="rounded bg-rosso-corsa/20 px-1.5 py-0.5 text-[10px] font-bold text-light-primary dark:text-dark-primary">
            TS
          </span>
          <span>Typed Schema</span>
        </div>
        <div className="ml-4 flex items-center gap-2.5 rounded-sm border border-light-outline bg-light-surface-alt px-3 py-2 text-xs font-semibold dark:border-dark-outline dark:bg-dark-background">
          <MaterialIcon
            name="code"
            size={15}
            className="text-light-primary dark:text-dark-primary"
          />
          <span>REST Endpoints</span>
        </div>
      </div>
    );
  }

  if (type === "trace") {
    return (
      <div className="mt-6 flex items-center justify-center pt-2">
        <svg viewBox="0 0 360 36" className="h-8 w-full max-w-sm" aria-hidden="true">
          <path
            d="M 10 26 H 110 L 135 12 H 235 L 260 26 H 350"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-light-outline dark:text-dark-outline"
          />
          <path
            d="M 10 26 H 110 L 135 12 H 235 L 260 26 H 350"
            fill="none"
            stroke="var(--accent-fill)"
            strokeWidth="2"
            className="trace-pulse"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="mt-6 flex justify-end">
      <div className="rounded-md border border-light-outline bg-light-surface-alt px-4 py-2.5 font-mono text-xs dark:border-dark-outline dark:bg-dark-background">
        <p>
          <span className="text-light-primary dark:text-dark-primary">
            const
          </span>{" "}
          pipeline ={" "}
          <span className="text-light-success dark:text-dark-success">
            &apos;clean&apos;
          </span>
          ;
        </p>
        <p className="text-muted-theme">
          await verify(&#123; fps:{" "}
          <span className="font-bold text-light-on-background dark:text-dark-on-background">
            60
          </span>{" "}
          &#125;);
        </p>
      </div>
    </div>
  );
};

const MarqueeRow = ({ items, direction = "left" }) => {
  const trackClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";

  return (
    <div className="marquee-group marquee-mask overflow-hidden py-1">
      <div className={`${trackClass} gap-3`}>
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex shrink-0 gap-3 pr-3"
            aria-hidden={dup === 1}
          >
            {items.map((skill) => (
              <div
                key={`${dup}-${skill.name}`}
                className="surface-card inline-flex items-center gap-2.5 rounded-full px-4 py-2 transition-colors hover:border-dark-primary/60"
              >
                <img
                  src={skill.icon}
                  alt={dup === 0 ? skill.name : ""}
                  loading="lazy"
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span className="whitespace-nowrap text-xs font-semibold">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const TechMarquee = React.memo(() => {
  const [activeTab, setActiveTab] = useState("all");

  const visibleBento =
    activeTab === "all"
      ? BENTO_CARDS
      : BENTO_CARDS.filter((card) => card.cat === activeTab);

  const tabs = [
    { id: "all", label: "All" },
    ...SKILL_GROUPS.map((g) => ({
      id: g.id,
      label: g.title,
    })),
  ];

  return (
    <section className="section-band relative z-10 py-20 md:py-24" id="stack">
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              02 / STACK
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Architecture &amp; Core Stack
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Tech stack categories"
            className="surface-card inline-flex flex-wrap items-center gap-1 self-start rounded-full p-1 md:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[36px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    isActive
                      ? "text-light-on-primary dark:text-dark-on-primary"
                      : "text-muted-theme hover:text-light-on-background dark:hover:text-dark-on-background"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-light-primary dark:bg-dark-primary"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {visibleBento.map((item) => (
            <article
              key={item.id}
              onMouseMove={handleSpotlightMove}
              className={`${item.span} surface-card bento-card spotlight-card flex min-h-[250px] flex-col justify-between rounded-lg p-6 transition-all duration-200 hover:-translate-y-1 hover:border-light-primary/60 dark:hover:border-dark-primary/60`}
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                  {item.eyebrow}
                </span>
                <h3 className="font-display mt-1.5 text-lg font-bold">
                  {item.title}
                </h3>
                <p className="text-muted-theme mt-1.5 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              <BentoVisual type={item.visual} />
            </article>
          ))}
        </div>

        <div className="space-y-3" aria-label="Technology stack marquee">
          <MarqueeRow items={ROW_ONE} direction="left" />
          <MarqueeRow items={ROW_TWO} direction="right" />
        </div>
      </div>
    </section>
  );
});
