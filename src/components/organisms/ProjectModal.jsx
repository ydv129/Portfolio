"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";

export const ProjectModal = ({ children, isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-matte-carbon/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
            className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-light-outline bg-light-surface text-light-on-surface transition hover:border-rosso-corsa hover:text-light-primary dark:border-dark-outline dark:bg-dark-surface-alt dark:text-dark-on-surface dark:hover:text-dark-primary"
            >
              <MaterialIcon name="close" size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
