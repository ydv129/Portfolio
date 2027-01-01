"use client";

import React from "react";

export const MaterialIcon = ({ name, size = 18, className = "" }) => (
  <span
    className={`material-symbols-outlined select-none ${className}`.trim()}
    style={{ fontSize: `${size}px` }}
    aria-hidden="true"
  >
    {name}
  </span>
);
