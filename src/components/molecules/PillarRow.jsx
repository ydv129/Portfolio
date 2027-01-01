import React from "react";
import { MaterialIcon } from "../atoms/MaterialIcon";

export const PillarRow = ({ iconName, title, summary }) => (
  <div className="flex items-start gap-4 rounded-md border border-light-outline/80 bg-light-surface-alt/60 p-4 dark:border-dark-outline dark:bg-dark-surface-alt/60">
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-rosso-corsa/15 text-light-primary dark:text-dark-primary">
      <MaterialIcon name={iconName} size={18} />
    </span>
    <div>
      <h4 className="font-display text-sm font-bold">{title}</h4>
      <p className="text-muted-theme mt-1 text-xs leading-relaxed">{summary}</p>
    </div>
  </div>
);
