"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import {
  PROFILE_NAME,
  PROFILE_ROLE,
  PROFILE_URL,
} from "@/constants/profile";
import { appProjects, gameProjects, webProjects } from "@/data/projects";

const HeroParticles = dynamic(
  () => import("./HeroParticles"),
  { ssr: false },
);

const TOTAL_PROJECTS =
  webProjects.length + appProjects.length + gameProjects.length;

const LEFT_NODES = [
  { id: "motion", label: "Motion UI", detail: "GSAP & Framer Motion", icon: "animation" },
  { id: "react", label: "React & TS", detail: "Component Systems", icon: "grid_view" },
  { id: "ui", label: "Responsive UI", detail: "Mobile-First Craft", icon: "tune" },
];

const RIGHT_NODES = [
  { id: "apis", label: "Python & Node", detail: "Python, Node.js, PHP & Laravel", icon: "bolt" },
  { id: "builds", label: `${TOTAL_PROJECTS} Builds`, detail: "Web, Apps & Games", icon: "rocket_launch" },
  { id: "db", label: "SQL & NoSQL", detail: "Postgres, MySQL & Mongo", icon: "code" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export const HeroSection = () => {
  const [topoCaption, setTopoCaption] = useState("Hover any node to inspect");

  const scrollToSection = (id) => {
    const target = document.querySelector(`section#${id}`);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden py-16 md:py-24"
      id="inicio"
    >
      <HeroParticles />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[220px] w-[680px] -rotate-[28deg] rounded-full bg-gradient-to-r from-transparent via-rosso-corsa/20 to-transparent blur-[64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-[240px] w-[560px] -translate-x-1/2 rounded-full bg-rosso-corsa/10 blur-[110px]"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-container relative z-10 flex flex-col items-center text-center"
      >
        <motion.div variants={itemVariants} className="mb-5">
          <Badge dot>
            <MaterialIcon name="hexagon" size={14} />
            <span>
              {PROFILE_NAME} · {PROFILE_ROLE}
            </span>
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
        >
          {PROFILE_NAME.split(" ")[0]}{" "}
          <span className="text-muted-theme">·</span>{" "}
          <span className="text-light-primary dark:text-dark-primary">
            {PROFILE_NAME.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-muted-theme mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
        >
          Building responsive web applications, interactive interfaces, and
          full-stack products with React, Next.js, TypeScript, Python, Node.js,
          and modern databases.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection("proyectos")}
            className="rounded-full"
          >
            <span>Explore Work</span>
            <MaterialIcon name="arrow_forward" size={18} />
          </Button>

          <Button
            variant="secondary"
            size="lg"
            href={PROFILE_URL}
            external
            className="rounded-full"
          >
            <MaterialIcon
              name="code"
              size={18}
              className="text-light-primary dark:text-dark-primary"
            />
            <span>GitHub</span>
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={() => scrollToSection("contactos")}
            className="rounded-full"
          >
            <MaterialIcon
              name="chat"
              size={17}
              className="text-light-primary dark:text-dark-primary"
            />
            <span>Get in Touch</span>
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="relative mt-14 w-full max-w-4xl pt-4"
        >
          <svg
            viewBox="0 0 900 240"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            aria-hidden="true"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              className="text-light-outline/60 dark:text-dark-outline/70"
            >
              <path d="M 96 42 H 260 L 310 120 H 396" />
              <path d="M 96 120 H 396" />
              <path d="M 96 198 H 260 L 310 120 H 396" />
              <path d="M 804 42 H 640 L 590 120 H 504" />
              <path d="M 804 120 H 504" />
              <path d="M 804 198 H 640 L 590 120 H 504" />
            </g>
            <g
              fill="none"
              stroke="var(--accent-fill)"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M 96 42 H 260 L 310 120 H 396" className="trace-pulse trace-delay-1" />
              <path d="M 96 120 H 396" className="trace-pulse trace-delay-2" />
              <path d="M 96 198 H 260 L 310 120 H 396" className="trace-pulse trace-delay-3" />
              <path d="M 804 42 H 640 L 590 120 H 504" className="trace-pulse trace-delay-2" />
              <path d="M 804 120 H 504" className="trace-pulse trace-delay-3" />
              <path d="M 804 198 H 640 L 590 120 H 504" className="trace-pulse trace-delay-1" />
            </g>
          </svg>

          <div className="relative z-10 grid min-h-[240px] grid-cols-1 items-center gap-6 md:grid-cols-3 md:gap-8">
            <div className="flex flex-row flex-wrap items-center justify-center gap-3 md:flex-col md:items-start">
              {LEFT_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setTopoCaption(node.detail)}
                  onFocus={() => setTopoCaption(node.detail)}
                  onMouseLeave={() => setTopoCaption("Hover any node to inspect")}
                  className="surface-card flex items-center gap-2.5 rounded-md px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition hover:-translate-y-0.5 hover:border-rosso-corsa/60"
                >
                  <MaterialIcon
                    name={node.icon}
                    size={16}
                    className="text-light-primary dark:text-dark-primary"
                  />
                  <span>{node.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center gap-2.5">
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
                  className="absolute h-10 w-10 object-contain"
                />
              </div>
              <span className="text-muted-theme text-xs font-semibold tracking-wide">
                {topoCaption}
              </span>
            </div>

            <div className="flex flex-row flex-wrap items-center justify-center gap-3 md:flex-col md:items-end">
              {RIGHT_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setTopoCaption(node.detail)}
                  onFocus={() => setTopoCaption(node.detail)}
                  onMouseLeave={() => setTopoCaption("Hover any node to inspect")}
                  className="surface-card flex items-center gap-2.5 rounded-md px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition hover:-translate-y-0.5 hover:border-rosso-corsa/60"
                >
                  <span>{node.label}</span>
                  <MaterialIcon
                    name={node.icon}
                    size={16}
                    className="text-light-primary dark:text-dark-primary"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
