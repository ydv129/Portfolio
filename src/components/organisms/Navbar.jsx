"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { PROFILE_NAME, PROFILE_ROLE } from "@/constants/profile";
import { DarkModeToggle } from "./DarkModeToggle";

const HOME_NAV_ITEMS = [
  { label: "Home", id: "inicio", icon: "home" },
  { label: "About", id: "sobre-mi", icon: "person" },
  { label: "Services", id: "servicios", icon: "tune" },
  { label: "Work", id: "proyectos", icon: "work" },
];

const PAGE_NAV_ITEMS = [
  { label: "Home", path: "/", icon: "home" },
  { label: "About", path: "/about", icon: "person" },
  { label: "Services", path: "/service", icon: "tune" },
  { label: "Work", path: "/project", icon: "work" },
];

const scrollToHomeSection = (id) => {
  const section = document.querySelector(`section#${id}`);
  if (!section) return;
  const y = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y - 80, behavior: "smooth" });
};

export const Navbar = React.memo(({ mode = "home" }) => {
  const [activeSection, setActiveSection] = useState(
    mode === "home" ? "inicio" : "/",
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const navItems = useMemo(
    () => (mode === "home" ? HOME_NAV_ITEMS : PAGE_NAV_ITEMS),
    [mode],
  );

  useEffect(() => {
    if (mode !== "home") {
      setActiveSection(pathname || "/");
      return undefined;
    }

    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = HOME_NAV_ITEMS.map((item) => ({
        id: item.id,
        element: document.querySelector(`section#${item.id}`),
      })).filter((entry) => entry.element);

      const scrollPosition = window.scrollY + window.innerHeight / 3;
      for (let idx = sections.length - 1; idx >= 0; idx -= 1) {
        if (scrollPosition >= sections[idx].element.offsetTop) {
          setActiveSection(sections[idx].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, mode]);

  const goHome = () => {
    setIsMenuOpen(false);
    if (mode === "home") {
      scrollToHomeSection("inicio");
      return;
    }
    router.push("/");
  };

  const onSelectItem = (item) => {
    setIsMenuOpen(false);
    if (mode === "home") {
      setActiveSection(item.id);
      scrollToHomeSection(item.id);
    } else {
      setActiveSection(item.path);
      router.push(item.path);
    }
  };

  const goContact = () => {
    setIsMenuOpen(false);
    if (mode === "home") {
      scrollToHomeSection("contactos");
      return;
    }
    router.push("/#contactos");
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <motion.div
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-rosso-corsa"
        style={{ scaleX }}
      />
      <nav
        aria-label="Primary navigation"
        className={`glass-nav-shell w-full border-b px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          isScrolled
            ? "border-light-outline bg-light-surface/90 backdrop-blur-2xl dark:border-dark-outline dark:bg-dark-surface/85"
            : "border-light-outline/60 bg-light-surface/75 backdrop-blur-2xl dark:border-white/10 dark:bg-dark-surface/65"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={goHome}
            aria-label="Go to home"
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-light-outline/60 bg-light-surface-alt/80 transition-all duration-200 group-hover:rotate-12 group-hover:scale-105 group-hover:border-rosso-corsa dark:border-white/10 dark:bg-dark-background/70">
              <img
                src="/favicon.ico"
                alt="Neeraj Yadav logo"
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight">
                {PROFILE_NAME}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-light-primary dark:text-dark-primary">
                {PROFILE_ROLE}
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 rounded-md border border-light-outline bg-light-surface-alt/70 p-1 dark:border-dark-outline dark:bg-dark-surface-alt/70 lg:flex">
            {navItems.map((item) => {
              const key = mode === "home" ? item.id : item.path;
              const isActive =
                mode === "home"
                  ? activeSection === item.id
                  : item.path === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.path);
              return (
                <motion.button
                  type="button"
                  key={key}
                  onClick={() => onSelectItem(item)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className={`relative rounded-sm px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-light-on-surface dark:text-dark-on-surface"
                      : "text-muted-theme hover:text-light-on-background dark:hover:text-dark-on-background"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                      }}
                      className="absolute inset-0 rounded-sm border border-light-primary/60 bg-light-surface shadow-sm dark:border-rosso-corsa/70 dark:bg-dark-background"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <MaterialIcon
                      name={item.icon}
                      size={14}
                      className={
                        isActive
                          ? "text-light-primary dark:text-dark-primary"
                          : "opacity-70"
                      }
                    />
                    <span>{item.label}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              onClick={goContact}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="group hidden min-h-[40px] items-center gap-1.5 rounded-md bg-light-primary px-4 text-xs font-bold text-light-on-primary transition hover:opacity-95 dark:bg-dark-primary dark:text-dark-on-primary sm:inline-flex"
            >
              <span>Connect</span>
              <MaterialIcon
                name="north_east"
                size={15}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>

            <DarkModeToggle />

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-light-outline bg-light-surface text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface lg:hidden"
            >
              <MaterialIcon name={isMenuOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="surface-card absolute inset-x-4 top-20 z-50 rounded-lg p-4 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const key = mode === "home" ? item.id : item.path;
                const isActive =
                  mode === "home"
                    ? activeSection === item.id
                    : pathname === item.path;
                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => onSelectItem(item)}
                    className={`flex min-h-[44px] items-center gap-3 rounded-md px-4 text-sm font-semibold ${
                      isActive
                        ? "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary"
                        : "hover:bg-light-surface-alt dark:hover:bg-dark-surface-alt"
                    }`}
                  >
                    <MaterialIcon name={item.icon} size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={goContact}
                className="mt-1 flex min-h-[44px] items-center gap-3 rounded-md bg-rosso-corsa/15 px-4 text-sm font-bold text-light-primary dark:text-dark-primary"
              >
                <MaterialIcon name="chat" size={18} />
                <span>Direct Contact</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});
