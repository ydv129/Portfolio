"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { PageShell } from "../templates/PageShell";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { ProjectSvgCover } from "../atoms/ProjectSvgCover";
import { ProjectCard } from "../molecules/ProjectCard";
import { ProjectModal } from "../organisms/ProjectModal";

const ProjectGalleryPage = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const pathname = usePathname();

  return (
    <PageShell mode="page">
      <section className="section-container py-16 md:py-24" id="proyectos">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-light-outline pb-8 dark:border-dark-outline lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              01 / WORK ARCHIVE
            </span>
            <h1 className="font-display text-4xl font-bold sm:text-5xl">
              Selected Projects
            </h1>
            <p className="text-muted-theme text-base leading-relaxed">
              Real repositories from GitHub covering web platforms, Python
              applications, and upcoming browser games.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="surface-card text-muted-theme rounded-full px-4 py-2 text-xs font-bold tabular-nums">
              {projects.length === 0 ? "Coming Soon" : `${projects.length} Builds`}
            </span>

            <nav
              className="surface-card inline-flex flex-wrap items-center gap-1 rounded-full p-1"
              aria-label="Project categories"
            >
              {[
                { to: "/project", label: "Websites" },
                { to: "/project/app", label: "Apps" },
                { to: "/project/game", label: "Games" },
              ].map((tab) => {
                const isActive = pathname === tab.to;
                return (
                  <Link
                    key={tab.to}
                    href={tab.to}
                    className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary"
                        : "text-muted-theme hover:text-light-on-background dark:hover:text-dark-on-background"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </motion.div>

        {projects.length === 0 ? (
          <div className="surface-card bento-card mx-auto grid max-w-3xl items-center gap-6 overflow-hidden rounded-lg p-6 sm:grid-cols-12">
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
              <h2 className="font-display text-2xl font-bold">
                Games — Coming Soon
              </h2>
              <p className="text-muted-theme text-sm leading-relaxed">
                Browser games are currently in development. Browse Websites and
                Apps in the meantime.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  to="/project/app"
                  className="rounded-full"
                >
                  View Apps
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  to="/project"
                  className="rounded-full"
                >
                  View Websites
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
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
          </div>
        )}
      </section>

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
                {selectedProject.body.map((text, index) => (
                  <p key={`${selectedProject.id}-body-${index}`}>{text}</p>
                ))}
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                  Used technology
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.techIconUrls.map((iconUrl) => (
                    <img
                      src={iconUrl}
                      alt=""
                      key={iconUrl}
                      loading="lazy"
                      className="h-7 w-7 object-contain"
                    />
                  ))}
                </div>
              </div>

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
    </PageShell>
  );
};

export default ProjectGalleryPage;
