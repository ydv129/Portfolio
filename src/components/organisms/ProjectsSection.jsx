"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { ProjectSvgCover } from "../atoms/ProjectSvgCover";
import { ProjectCard } from "../molecules/ProjectCard";
import { ProjectModal } from "./ProjectModal";
import {
  appProjects,
  gameProjects,
  homeFeaturedProjects,
  webProjects,
} from "@/data/projects";

const TABS = [
  { id: "featured", label: "All", icon: "apps" },
  { id: "web", label: "Websites", icon: "language" },
  { id: "app", label: "Apps", icon: "layers" },
  { id: "game", label: "Games", icon: "sports_esports" },
];

export const ProjectsSection = React.memo(() => {
  const [activeTab, setActiveTab] = useState("featured");
  const [selectedProject, setSelectedProject] = useState(null);

  const displayedProjects = useMemo(() => {
    if (activeTab === "web") return webProjects;
    if (activeTab === "app") return appProjects;
    if (activeTab === "game") return gameProjects;
    return homeFeaturedProjects;
  }, [activeTab]);

  return (
    <section className="section-band relative z-10 py-20 md:py-24" id="proyectos">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              04 / SELECTED WORK
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Featured Builds
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Work categories"
            className="surface-card inline-flex flex-wrap items-center gap-1 self-start rounded-full p-1 md:self-auto"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    isActive
                      ? "text-light-on-primary dark:text-dark-on-primary"
                      : "text-muted-theme hover:text-light-on-background dark:hover:text-dark-on-background"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-light-primary dark:bg-dark-primary"
                    />
                  )}
                  <MaterialIcon
                    name={tab.icon}
                    size={15}
                    className="relative z-10"
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {displayedProjects.length === 0 ? (
            <motion.div
              key="games-coming-soon"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="surface-card bento-card mx-auto grid max-w-3xl items-center gap-6 overflow-hidden rounded-lg p-6 sm:grid-cols-12"
            >
              <div className="aspect-video overflow-hidden rounded-md border border-light-outline dark:border-dark-outline sm:col-span-6">
                <ProjectSvgCover
                  title="Games"
                  category="Interactive Builds"
                  language="Coming Soon"
                  motif="game"
                />
              </div>
              <div className="space-y-3 sm:col-span-6">
                <span className="inline-flex rounded-full border border-light-primary/40 bg-rosso-corsa/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-primary dark:border-dark-primary/40 dark:text-dark-primary">
                  Coming Soon
                </span>
                <h3 className="font-display text-2xl font-bold">
                  Games — Coming Soon
                </h3>
                <p className="text-muted-theme text-sm leading-relaxed">
                  Browser games and interactive canvas experiments are currently
                  in development. Explore shipped Websites and Apps meanwhile.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveTab("app")}
                    className="rounded-full"
                  >
                    View Apps
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setActiveTab("web")}
                    className="rounded-full"
                  >
                    View Websites
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {displayedProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  language={project.language}
                  motif={project.motif}
                  technologies={project.technologies}
                  delay={index * 0.04}
                  onInspect={() => setSelectedProject(project)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Button variant="tertiary" size="md" to="/project">
            <span>View Full Project Archive</span>
            <MaterialIcon name="arrow_forward" size={16} />
          </Button>
        </div>
      </div>

      <ProjectModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div className="aspect-video overflow-hidden rounded-md border border-light-outline dark:border-dark-outline">
              <ProjectSvgCover
                title={selectedProject.title}
                category={selectedProject.category}
                language={selectedProject.language}
                motif={selectedProject.motif}
              />
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">
                {selectedProject.title}
              </h2>
              <div className="text-muted-theme space-y-2 text-sm leading-relaxed">
                {selectedProject.body.map((text, idx) => (
                  <p key={`${selectedProject.id}-b-${idx}`}>{text}</p>
                ))}
              </div>

              {selectedProject.technologies && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={`${selectedProject.id}-m-${tech}`}
                      className="rounded-sm bg-rosso-corsa/10 px-2.5 py-1 text-xs font-semibold text-light-primary dark:text-dark-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {selectedProject.demoUrl && (
                  <Button
                    variant="primary"
                    size="md"
                    href={selectedProject.demoUrl}
                    external
                  >
                    <MaterialIcon name="open_in_new" size={17} />
                    <span>Live Demo</span>
                  </Button>
                )}
                <Button
                  variant={selectedProject.demoUrl ? "secondary" : "primary"}
                  size="md"
                  href={selectedProject.repoUrl}
                  external
                >
                  <MaterialIcon name="code" size={17} />
                  <span>View on GitHub</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </ProjectModal>
    </section>
  );
});
