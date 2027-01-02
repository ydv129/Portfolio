"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { PROFILE_NAME } from "@/constants/profile";
import { DarkModeToggle } from "./DarkModeToggle";

const HOME_NAV_ITEMS = [
  { label: "Profile", id: "sobre-mi", icon: "person" },
  { label: "Stack", id: "stack", icon: "layers" },
  { label: "Work", id: "proyectos", icon: "work" },
  { label: "Contact", id: "contactos", icon: "chat" },
];

const PAGE_NAV_ITEMS = [
  { label: "Profile", path: "/about", icon: "person" },
  { label: "Stack", path: "/#stack", icon: "layers" },
  { label: "Work", path: "/project", icon: "work" },
  { label: "Contact", path: "/#contactos", icon: "chat" },
];

const scrollToHomeSection = (id) => {
  const section = document.querySelector(`section#${id}`);
  if (!section) return;
  const y = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y - 72, behavior: "smooth" });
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
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[#FF5A4E]"
        style={{ scaleX }}
      />
      <nav
        aria-label="Primary navigation"
        className={`w-full border-b px-[20px] transition-colors duration-200 md:px-[32px] ${
          isScrolled
            ? "border-light-outline bg-[#FAFAF8]/85 backdrop-blur-md dark:border-dark-outline dark:bg-[#070708]/85"
            : "border-light-outline/50 bg-[#FAFAF8]/70 backdrop-blur-md dark:border-white/10 dark:bg-[#070708]/70"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 md:h-[72px]">
          <button
            type="button"
            onClick={goHome}
            aria-label="Go to home"
            className="group flex min-h-[44px] items-center gap-3 text-left focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-light-outline/70 bg-light-surface transition-all duration-200 group-hover:rotate-12 group-hover:scale-105 group-hover:border-[#FF5A4E] dark:border-white/15 dark:bg-dark-surface">
              <img
                src="/favicon.ico"
                alt="Neeraj Yadav logo"
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-[var(--name-color)]">
              {PROFILE_NAME}
            </span>
          </button>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              const key = mode === "home" ? item.id : item.path;
              const isActive =
                mode === "home"
                  ? activeSection === item.id
                  : item.path === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.path);
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => onSelectItem(item)}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 ${
                    isActive
                      ? "text-[var(--name-color)]"
                      : "text-muted-theme hover:text-[var(--name-color)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FF5A4E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <DarkModeToggle />

            <button
              type="button"
              onClick={goContact}
              className="group hidden h-[44px] items-center gap-1.5 rounded-full bg-[#FF5A4E] px-[20px] text-xs font-bold text-white transition hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 sm:inline-flex"
            >
              <span>Connect</span>
              <MaterialIcon
                name="north_east"
                size={15}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline bg-light-surface text-light-on-surface focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-dark-surface dark:text-dark-on-surface lg:hidden"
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
                        ? "bg-[#FF5A4E] text-white"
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
                className="mt-1 flex min-h-[44px] items-center gap-3 rounded-md bg-[#FF5A4E]/15 px-4 text-sm font-bold text-[#FF5A4E]"
              >
                <MaterialIcon name="chat" size={18} />
                <span>Connect</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});
