"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";

export const AccordionItem = ({ title, content }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="surface-card overflow-hidden rounded-lg">
      <button
        type="button"
        aria-expanded={isActive}
        onClick={() => setIsActive((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-light-surface-alt/60 dark:hover:bg-dark-surface-alt/50"
      >
        <h3 className="font-display text-base font-semibold">{title}</h3>
        <MaterialIcon
          name="expand_more"
          size={20}
          className={`shrink-0 text-light-primary transition-transform duration-200 dark:text-dark-primary ${
            isActive ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-muted-theme border-t border-light-outline px-6 py-4 text-sm leading-relaxed dark:border-dark-outline">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
