"use client";

import React from "react";
import Link from "next/link";

const VARIANTS = {
  primary:
    "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-95 shadow-md shadow-rosso-corsa/15",
  secondary:
    "surface-card hover:border-rosso-corsa/60 text-light-on-background dark:text-dark-on-background",
  tertiary:
    "text-light-primary dark:text-dark-primary hover:underline underline-offset-4",
};

const SIZES = {
  sm: "min-h-[36px] px-4 text-xs",
  md: "min-h-[44px] px-5 text-sm",
  lg: "min-h-[52px] px-7 text-sm",
};

export const Button = ({
  variant = "primary",
  size = "md",
  to,
  href,
  external = false,
  className = "",
  children,
  ...rest
}) => {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`.trim();

  if (to) {
    return (
      <Link href={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
};
