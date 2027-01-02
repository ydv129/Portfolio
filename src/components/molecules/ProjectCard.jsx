"use client";

import React from "react";
import { motion } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { ProjectSvgCover } from "../atoms/ProjectSvgCover";
import { handleSpotlightMove } from "@/utils/spotlight";

export const ProjectCard = ({
  title,
  description,
  category = "Project",
  language = "",
  motif = "web",
  technologies = [],
  onInspect,
  delay = 0,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    whileHover={{ y: -5 }}
    onMouseMove={handleSpotlightMove}
    className="surface-card bento-card spotlight-card group relative flex flex-col overflow-hidden rounded-lg transition-colors hover:border-light-primary/55 dark:hover:border-dark-primary/55"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-light-primary transition-transform duration-300 group-hover:scale-x-100 dark:bg-dark-primary"
    />

    <div className="relative aspect-video w-full overflow-hidden bg-matte-carbon">
      <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
        <ProjectSvgCover
          title={title}
          category={category}
          language={language}
          motif={motif}
        />
      </div>
      <span className="absolute left-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-md border border-dark-primary/40 bg-matte-carbon/90 text-dark-primary">
        <MaterialIcon
          name={category === "App" ? "layers" : "code"}
          size={17}
        />
      </span>
    </div>

    <div className="relative z-10 flex flex-1 flex-col p-6">
      <h3 className="font-display line-clamp-1 text-lg font-bold">{title}</h3>
      <p className="text-muted-theme mt-2 line-clamp-2 text-sm leading-relaxed">
        {description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <button
          type="button"
          onClick={onInspect}
          aria-haspopup="dialog"
          aria-label={`Open details for ${title}`}
          className="inline-flex items-center gap-1 rounded-sm text-xs font-bold text-light-primary after:absolute after:inset-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 dark:text-dark-primary dark:focus-visible:ring-dark-primary"
        >
          <span>Learn More</span>
          <MaterialIcon
            name="chevron_right"
            size={16}
            className="transition-transform duration-150 group-hover:translate-x-1"
          />
        </button>

        {technologies.length > 0 && (
          <span className="text-muted-theme text-[11px] font-semibold">
            {technologies.slice(0, 2).join(" · ")}
          </span>
        )}
      </div>
    </div>
  </motion.article>
);
