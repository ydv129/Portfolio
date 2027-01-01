import React from "react";
import { PageShell } from "@/components/templates/PageShell";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { MaterialIcon } from "@/components/atoms/MaterialIcon";

export default function NotFound() {
  return (
    <PageShell mode="page">
      <section className="section-container flex min-h-[calc(100vh-14rem)] items-center justify-center py-20">
        <div className="surface-card bento-card relative w-full max-w-2xl overflow-hidden rounded-lg p-8 text-center sm:p-12">
          <div className="horizon-bloom" aria-hidden="true" />

          <div className="relative z-10 flex flex-col items-center gap-5">
            <Badge dot>404 / ROUTE NOT FOUND</Badge>

            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              Page Not{" "}
              <span className="text-light-primary dark:text-dark-primary">
                Found
              </span>
            </h1>

            <p className="text-muted-theme max-w-md text-sm leading-relaxed sm:text-base">
              The page you requested does not exist or has been moved. Return
              home, browse shipped builds, or send an enquiry.
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" size="lg" to="/" className="rounded-full">
                <MaterialIcon name="home" size={18} />
                <span>Back to Home</span>
              </Button>

              <Button
                variant="secondary"
                size="lg"
                to="/project"
                className="rounded-full"
              >
                <MaterialIcon name="layers" size={17} />
                <span>Explore Projects</span>
              </Button>

              <Button
                variant="secondary"
                size="lg"
                to="/#contactos"
                className="rounded-full"
              >
                <MaterialIcon name="chat" size={17} />
                <span>Contact Me</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
