"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import {
  PROFILE_HOBBIES,
  PROFILE_LOCATION,
  PROFILE_NAME,
  PROFILE_ROLE,
  PROFILE_URL,
} from "@/constants/profile";
import { appProjects, gameProjects, webProjects } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { handleSpotlightMove } from "@/utils/spotlight";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_BUILDS =
  webProjects.length + appProjects.length + gameProjects.length;
const TOTAL_TOOLS = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

const DISCIPLINES = [
  {
    id: "01",
    title: "Frontend Systems",
    iconName: "code",
    metric: "React · TS",
    description:
      "Responsive component architectures, accessible UI primitives, and clean state management built for mobile and desktop.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "02",
    title: "Motion Choreography",
    iconName: "animation",
    metric: "60fps GPU",
    description:
      "GSAP ScrollTrigger timelines, Framer Motion layout transitions, and reduced-motion-safe micro-interactions.",
    tags: ["GSAP", "Framer Motion", "Zero-CLS"],
  },
  {
    id: "03",
    title: "Backend & APIs",
    iconName: "dns",
    metric: "Python · Node",
    description:
      "Structured server-side logic, automation, and scalable endpoints using Python, Node.js, Express, PHP, and Laravel.",
    tags: ["Python", "Node.js", "Express", "Laravel"],
  },
  {
    id: "04",
    title: "Data & Tooling",
    iconName: "layers",
    metric: "SQL · NoSQL",
    description:
      "Relational and document database schemas paired with Figma design handoffs and Git-driven workflows.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "Git"],
  },
];

export const AboutSection = React.memo(() => {
  const sectionRef = useRef(null);
  const [activeDiscipline, setActiveDiscipline] = useState(DISCIPLINES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.from(".about-gsap-card", {
        y: 20,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const target = document.querySelector("section#contactos");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-divider relative z-10 py-20 md:py-24"
      id="sobre-mi"
    >
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              01 / PROFILE
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Engineering Focus &amp; Craft
            </h2>
          </div>

          <div className="surface-card inline-flex items-center gap-3 self-start rounded-sm px-4 py-2 text-xs font-semibold sm:self-auto">
            <span className="text-muted-theme inline-flex items-center gap-1.5">
              <MaterialIcon
                name="location_on"
                size={15}
                className="text-light-primary dark:text-dark-primary"
              />
              <span>{PROFILE_LOCATION}</span>
            </span>
            <span
              className="h-4 w-px bg-light-outline dark:bg-dark-outline"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-1.5 text-light-primary dark:text-dark-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rosso-corsa" />
              <span>Available</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div
            onMouseMove={handleSpotlightMove}
            className="about-gsap-card surface-card bento-card spotlight-card flex flex-col justify-between gap-8 rounded-lg p-7 sm:p-8 lg:col-span-7"
          >
            <div className="relative z-10 flex flex-col gap-4">
              <span className="inline-flex self-start rounded-sm border border-light-outline bg-light-surface-alt px-3 py-1 text-xs font-bold uppercase tracking-wider text-light-primary dark:border-dark-outline dark:bg-dark-background dark:text-dark-primary">
                {PROFILE_ROLE}
              </span>
              <h3 className="font-display max-w-[30ch] text-2xl font-bold leading-tight sm:text-3xl">
                Building clean, responsive systems from interface to database.
              </h3>
              <p className="text-muted-theme max-w-[60ch] text-sm leading-relaxed sm:text-base">
                I&apos;m {PROFILE_NAME}, a full-stack developer focused on
                React, Next.js, TypeScript, Python, Node.js, and modern
                SQL/NoSQL backends. Outside code, I enjoy{" "}
                {PROFILE_HOBBIES.toLowerCase()}.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 border-y border-light-outline py-5 dark:border-dark-outline">
              <div>
                <span className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
                  {TOTAL_BUILDS}
                </span>
                <p className="text-muted-theme mt-1 text-[11px] font-semibold uppercase tracking-wider">
                  Shipped Builds
                </p>
              </div>
              <div className="border-l border-light-outline pl-4 dark:border-dark-outline">
                <span className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
                  {TOTAL_TOOLS}
                </span>
                <p className="text-muted-theme mt-1 text-[11px] font-semibold uppercase tracking-wider">
                  Core Tools
                </p>
              </div>
              <div className="border-l border-light-outline pl-4 dark:border-dark-outline">
                <span className="font-display text-2xl font-bold text-light-primary dark:text-dark-primary sm:text-3xl">
                  60fps
                </span>
                <p className="text-muted-theme mt-1 text-[11px] font-semibold uppercase tracking-wider">
                  Motion Target
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="md" onClick={scrollToContact}>
                  <MaterialIcon name="chat" size={16} />
                  <span>Contact Me</span>
                </Button>

                <Button variant="secondary" size="md" href={PROFILE_URL} external>
                  <MaterialIcon name="code" size={16} />
                  <span>GitHub</span>
                </Button>
              </div>

              <Button variant="tertiary" size="md" to="/about">
                <span>Full Profile</span>
                <MaterialIcon name="arrow_forward" size={16} />
              </Button>
            </div>
          </div>

          <div
            onMouseMove={handleSpotlightMove}
            className="about-gsap-card surface-card bento-card spotlight-card flex flex-col justify-between gap-4 rounded-lg p-7 sm:p-8 lg:col-span-5"
          >
            <div className="relative z-10 flex items-center justify-between border-b border-light-outline pb-3 dark:border-dark-outline">
              <span className="text-muted-theme text-xs font-bold uppercase tracking-widest">
                Discipline Spec
              </span>
              <span className="text-xs font-bold tabular-nums text-light-primary dark:text-dark-primary">
                {activeDiscipline.metric}
              </span>
            </div>

            <div
              className="relative z-10 flex flex-col gap-2"
              role="tablist"
              aria-label="Engineering disciplines"
            >
              {DISCIPLINES.map((item) => {
                const isSelected = activeDiscipline.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDiscipline(item)}
                    className={`group flex w-full items-center justify-between rounded-sm border px-4 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "border-rosso-corsa/70 bg-light-surface-alt dark:bg-dark-background"
                        : "border-light-outline/60 bg-transparent hover:border-rosso-corsa/50 dark:border-dark-outline"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold ${
                          isSelected
                            ? "text-light-primary dark:text-dark-primary"
                            : "text-muted-theme"
                        }`}
                      >
                        {item.id}
                      </span>
                      <span className="text-sm font-semibold">{item.title}</span>
                    </span>
                    <MaterialIcon
                      name="arrow_forward"
                      size={17}
                      className={`transition-transform duration-150 ${
                        isSelected
                          ? "translate-x-0.5 text-light-primary dark:text-dark-primary"
                          : "text-muted-theme group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 flex flex-col gap-2.5 rounded-md border border-light-outline bg-light-surface-alt p-4 dark:border-dark-outline dark:bg-dark-background">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-rosso-corsa/15 text-light-primary dark:text-dark-primary">
                  <MaterialIcon name={activeDiscipline.iconName} size={17} />
                </span>
                <span className="font-display text-sm font-bold">
                  {activeDiscipline.title}
                </span>
              </div>
              <p className="text-muted-theme text-xs leading-relaxed">
                {activeDiscipline.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDiscipline.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-light-outline bg-light-surface px-2.5 py-1 text-[11px] font-semibold dark:border-dark-outline dark:bg-dark-surface"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
