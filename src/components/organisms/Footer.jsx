"use client";

import React from "react";
import Link from "next/link";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { PROFILE_NAME, PROFILE_URL } from "@/constants/profile";

export const Footer = React.memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-light-outline bg-light-surface/80 py-8 backdrop-blur-md dark:border-dark-outline dark:bg-dark-surface/80">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <MaterialIcon
            name="hexagon"
            size={18}
            className="text-light-primary dark:text-dark-primary"
          />
          <div>
            <p className="font-display text-sm font-bold tracking-wide">
              {PROFILE_NAME}
            </p>
            <p className="text-muted-theme text-xs">
              &copy; {currentYear}. All Rights Reserved.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={PROFILE_URL}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-light-outline bg-light-surface-alt text-light-on-surface transition hover:-translate-y-0.5 hover:border-rosso-corsa hover:text-light-primary dark:border-dark-outline dark:bg-dark-surface-alt dark:text-dark-on-surface dark:hover:text-dark-primary"
          >
            <MaterialIcon name="code" size={18} />
          </a>
          <Link
            href="/#contactos"
            aria-label="Contact form"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-light-outline bg-light-surface-alt text-light-on-surface transition hover:-translate-y-0.5 hover:border-rosso-corsa hover:text-light-primary dark:border-dark-outline dark:bg-dark-surface-alt dark:text-dark-on-surface dark:hover:text-dark-primary"
          >
            <MaterialIcon name="chat" size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
});
