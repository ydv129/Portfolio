"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PageShell } from "@/components/templates/PageShell";
import { Button } from "@/components/atoms/Button";
import { MaterialIcon } from "@/components/atoms/MaterialIcon";
import { PillarRow } from "@/components/molecules/PillarRow";
import { SkillCard } from "@/components/molecules/SkillCard";
import {
  PROFILE_HOBBIES,
  PROFILE_LOCATION,
  PROFILE_NAME,
  PROFILE_URL,
} from "@/constants/profile";
import { SKILL_GROUPS } from "@/data/skills";
import { handleSpotlightMove } from "@/utils/spotlight";

const PILLARS = [
  {
    id: "frontend",
    iconName: "code",
    title: "Frontend Engineering",
    summary:
      "Responsive React, Next.js & TypeScript interfaces with clean architecture.",
  },
  {
    id: "backend",
    iconName: "dns",
    title: "Backend & APIs",
    summary:
      "RESTful services and server logic using Python, Node.js, Express, PHP & Laravel.",
  },
  {
    id: "data",
    iconName: "layers",
    title: "Databases & Workflow",
    summary:
      "PostgreSQL, MySQL, MongoDB schemas alongside Figma & Git workflows.",
  },
];

export default function AboutPage() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <PageShell mode="page">
      <section className="section-container py-16 md:py-24" id="sobre-mi">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-light-outline pb-8 dark:border-dark-outline md:flex-row md:items-end"
        >
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              01 / PROFILE
            </span>
            <h1 className="font-display text-4xl font-bold sm:text-5xl">
              About {PROFILE_NAME}
            </h1>
            <p className="text-muted-theme text-base leading-relaxed">
              Full-stack developer focused on responsive interfaces, clean
              component architecture, and dependable backend systems.
            </p>
          </div>

          <div className="surface-card inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold md:self-auto">
            <MaterialIcon
              name="location_on"
              size={15}
              className="text-light-primary dark:text-dark-primary"
            />
            <span className="text-muted-theme">{PROFILE_LOCATION}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div
            onMouseMove={handleSpotlightMove}
            className="surface-card bento-card spotlight-card flex flex-col justify-between gap-6 rounded-lg p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
              <div className="overflow-hidden rounded-md border border-light-outline dark:border-dark-outline sm:col-span-5">
                <img
                  src="/img/home/home.jpg"
                  alt={`${PROFILE_NAME} portrait`}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="space-y-3 sm:col-span-7">
                <p className="text-sm leading-relaxed sm:text-base">
                  Hi, I&apos;m {PROFILE_NAME}, a full-stack developer passionate
                  about programming and web engineering.
                </p>
                <p className="text-muted-theme text-sm leading-relaxed">
                  Outside coding, I enjoy {PROFILE_HOBBIES.toLowerCase()}.
                </p>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-muted-theme space-y-2 text-xs leading-relaxed"
                  >
                    <p>
                      Self-driven developer continuously learning modern
                      frontend and backend engineering practices.
                    </p>
                    <p>
                      Experienced in freelance web design and development across
                      diverse product requirements and budgets.
                    </p>
                  </motion.div>
                )}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="text-xs font-bold text-light-primary hover:underline dark:text-dark-primary"
                >
                  {isExpanded ? "Read less" : "Read more"}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-light-outline pt-5 dark:border-dark-outline">
              <Button variant="primary" size="md" to="/#contactos">
                <MaterialIcon name="chat" size={16} />
                <span>Contact Me</span>
              </Button>
              <Button variant="secondary" size="md" href={PROFILE_URL} external>
                <MaterialIcon name="code" size={16} />
                <span>GitHub</span>
              </Button>
            </div>
          </div>

          <div
            onMouseMove={handleSpotlightMove}
            className="surface-card bento-card spotlight-card flex flex-col justify-between gap-4 rounded-lg p-6 sm:p-8 lg:col-span-5"
          >
            {PILLARS.map((pillar) => (
              <PillarRow
                key={pillar.id}
                iconName={pillar.iconName}
                title={pillar.title}
                summary={pillar.summary}
              />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-display mb-8 text-2xl font-bold sm:text-3xl">
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {SKILL_GROUPS.flatMap((group) =>
              group.items.map((item) => ({
                ...item,
                groupTitle: group.title,
              })),
            ).map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                icon={skill.icon}
                groupTitle={skill.groupTitle}
              />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
