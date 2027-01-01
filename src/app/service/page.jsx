"use client";

import React from "react";
import { motion } from "framer-motion";
import { PageShell } from "@/components/templates/PageShell";
import { Button } from "@/components/atoms/Button";
import { MaterialIcon } from "@/components/atoms/MaterialIcon";
import { AccordionItem } from "@/components/molecules/AccordionItem";
import { SERVICE_FAQS, SERVICES_LIST } from "@/data/services";
import { handleSpotlightMove } from "@/utils/spotlight";

export default function ServicesPage() {
  return (
    <PageShell mode="page">
      <section className="section-container py-16 md:py-24" id="servicios">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-light-outline pb-8 dark:border-dark-outline md:flex-row md:items-end"
        >
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-light-primary dark:text-dark-primary">
              02 / CAPABILITIES INDEX
            </span>
            <h1 className="font-display text-4xl font-bold sm:text-5xl">
              Engineering Services
            </h1>
            <p className="text-muted-theme text-base leading-relaxed">
              Six specialized web design and full-stack development capabilities
              structured for clean, fast product delivery.
            </p>
          </div>

          <Button
            variant="secondary"
            size="lg"
            to="/project"
            className="self-start md:self-auto"
          >
            <span>Explore Work</span>
            <MaterialIcon name="arrow_forward" size={17} />
          </Button>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => (
            <article
              key={service.id}
              onMouseMove={handleSpotlightMove}
              className="surface-card bento-card spotlight-card group relative flex flex-col overflow-hidden rounded-lg p-7 transition-all duration-200 hover:-translate-y-1 hover:border-rosso-corsa/60"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-rosso-corsa transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="mb-5 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-rosso-corsa/15 text-light-primary dark:text-dark-primary">
                  <MaterialIcon name={service.iconName} size={22} />
                </span>
                <span className="font-display text-muted-theme text-xs font-bold tracking-widest">
                  0{index + 1}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold">
                {service.title}
              </h2>
              <p className="text-muted-theme mt-2.5 text-sm leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="primary" size="lg" to="/#contactos" className="rounded-full">
            Start a Conversation
          </Button>
        </div>
      </section>

      <section className="section-container pb-24">
        <h2 className="font-display mb-8 text-2xl font-bold sm:text-3xl">
          Frequent Questions
        </h2>
        <div className="max-w-3xl space-y-4">
          {SERVICE_FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              title={faq.question}
              content={faq.answer}
            />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
