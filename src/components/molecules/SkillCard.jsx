"use client";

import React from "react";
import { motion } from "framer-motion";

export const SkillCard = ({ name, icon, groupTitle }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.02 }}
    whileTap={{ scale: 0.97 }}
    className="group flex flex-col items-center justify-center gap-2.5 rounded-md border border-light-outline bg-light-surface-alt/60 p-4 text-center transition-colors hover:border-rosso-corsa/60 dark:border-dark-outline dark:bg-dark-surface-alt/60"
  >
    <img
      alt={name}
      src={icon}
      loading="lazy"
      className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-110"
    />
    <div>
      <p className="text-xs font-bold">{name}</p>
      {groupTitle && (
        <p className="text-muted-theme text-[10px] font-medium uppercase tracking-wider">
          {groupTitle}
        </p>
      )}
    </div>
  </motion.div>
);
