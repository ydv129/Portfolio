import React from "react";

export const Badge = ({ children, dot = false, className = "" }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border border-rosso-corsa/30 bg-rosso-corsa/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-light-primary dark:text-dark-primary ${className}`.trim()}
  >
    {dot && (
      <span className="h-2 w-2 animate-pulse rounded-full bg-rosso-corsa" />
    )}
    {children}
  </span>
);
