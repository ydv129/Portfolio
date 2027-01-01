"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { handleSpotlightMove } from "@/utils/spotlight";

gsap.registerPlugin(ScrollTrigger);

const ENGAGEMENT_SCOPES = [
  {
    id: "ui-ux",
    tag: "DESIGN SYSTEMS",
    sprintTitle: "Design Sprint",
    retainerTitle: "UI Retainer",
    featured: false,
    ctaLabel: "Select Scope",
    items: [
      "Responsive web & mobile UI/UX design",
      "Consistent color, type & spacing tokens",
      "Interactive prototypes & component states",
      "Accessibility & WCAG contrast review",
    ],
  },
  {
    id: "fullstack",
    tag: "FULL-STACK & MOTION",
    sprintTitle: "Product Build",
    retainerTitle: "Core Partner",
    featured: true,
    ctaLabel: "Start Project",
    items: [
      "End-to-end React / Next.js & TypeScript app",
      "GSAP & Framer Motion 60fps choreography",
      "Python, Node.js, Express, PHP & Laravel APIs",
      "PostgreSQL, MySQL & MongoDB integration",
    ],
  },
  {
    id: "optimization",
    tag: "PERFORMANCE AUDIT",
    sprintTitle: "Audit & Tune",
    retainerTitle: "Maintenance",
    featured: false,
    ctaLabel: "Select Scope",
    items: [
      "Core Web Vitals & LCP image optimization",
      "Technical SEO & semantic metadata setup",
      "Bug fixes, dependency & content updates",
      "Cross-device responsive QA verification",
    ],
  },
];

export const ServicesSection = React.memo(() => {
  const sectionRef = useRef(null);
  const [mode, setMode] = useState("sprint");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.from(".service-gsap-card", {
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-divider relative z-10 py-20 md:py-24"
      id="servicios"
    >
      <div className="section-container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="surface-card mb-4 inline-flex items-center gap-1 rounded-full p-1">
            {[
              { id: "sprint", label: "Sprint" },
              { id: "retainer", label: "Retainer" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`min-h-[32px] rounded-full px-4 text-xs font-bold transition-colors ${
                  mode === tab.id
                    ? "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary"
                    : "text-muted-theme hover:text-light-on-background dark:hover:text-dark-on-background"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
            03 / CAPABILITIES
          </span>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Tailored Engineering Scopes
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ENGAGEMENT_SCOPES.map((scope) => (
            <article
              key={scope.id}
              onMouseMove={handleSpotlightMove}
              className={`service-gsap-card surface-card bento-card spotlight-card relative flex flex-col justify-between overflow-hidden rounded-lg p-7 transition-all duration-200 hover:-translate-y-1 ${
                scope.featured
                  ? "featured-laser border-light-primary/55 dark:border-dark-primary/55"
                  : "hover:border-light-primary/50 dark:hover:border-dark-primary/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-center gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      scope.featured
                        ? "text-light-primary dark:text-dark-primary"
                        : "text-muted-theme"
                    }`}
                  >
                    {scope.tag}
                  </span>
                  {scope.featured && (
                    <span className="rounded-sm border border-light-primary/40 bg-rosso-corsa/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-light-primary dark:border-dark-primary/40 dark:text-dark-primary">
                      Flagship
                    </span>
                  )}
                </div>

                <div className="my-5 border-b border-light-outline pb-5 text-center dark:border-dark-outline">
                  <h3 className="font-display text-2xl font-bold">
                    {mode === "sprint"
                      ? scope.sprintTitle
                      : scope.retainerTitle}
                  </h3>
                </div>

                <ul className="mb-8 space-y-3 text-sm">
                  {scope.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <MaterialIcon
                        name="check"
                        size={16}
                        className="mt-0.5 shrink-0 text-light-primary dark:text-dark-primary"
                      />
                      <span className="text-muted-theme">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={scope.featured ? "primary" : "secondary"}
                size="lg"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("select-enquiry-scope", {
                      detail: scope.sprintTitle,
                    }),
                  );
                  const target = document.querySelector("section#contactos");
                  if (target) {
                    const y =
                      target.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({ top: y - 80, behavior: "smooth" });
                  }
                }}
                className="w-full rounded-full"
              >
                <span>{scope.ctaLabel}</span>
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="tertiary" size="md" to="/service">
            <span>View All 6 Services &amp; FAQ</span>
            <MaterialIcon name="arrow_forward" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
});
