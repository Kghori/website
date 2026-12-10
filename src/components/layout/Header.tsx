"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { company } from "@/lib/company";
import { Wordmark } from "./Wordmark";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => scrollYProgress.on("change", (v) => setProgress(v)), [scrollYProgress]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 transition-[box-shadow,border-color] duration-500 ${
          scrolled ? "header-scrolled" : ""
        }`}
      >
        <div className="header-inner mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`${company.name} — home`}
          >
            <span className="text-text transition-transform duration-500 group-hover:rotate-[-6deg]">
              <Wordmark size={34} />
            </span>
            <span className="brand-name font-display">
              {company.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(item.href)}
                className="relative rounded-full px-3.5 py-2 text-[0.875rem] font-medium text-muted transition-colors duration-300 hover:text-text data-[active=true]:text-text"
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-copper transition-transform duration-400 ${
                    isActive(item.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/contact"
              className="header-primary group hidden items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft sm:inline-flex"
            >
              Start a project
              <Icon name="arrow" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-copper hover:text-copper lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Icon name="menu" size={18} />
            </button>
          </div>
        </div>
        <div
          className="reading-progress h-px origin-left"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <div className="absolute inset-0 bg-bg-deep/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              className="mobile-nav-panel absolute inset-x-0 top-0 border-b border-line px-5 pb-8 pt-5 sm:px-8"
              initial={reduce ? { opacity: 0 } : { y: "-100%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: "-100%" }}
              transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between">
                <span className="label-mono text-faint">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text"
                  aria-label="Close menu"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              <nav className="mt-6 flex flex-col" aria-label="Mobile">
                {[...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.08 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl font-bold tracking-[-0.03em] text-text"
                    >
                      {item.label}
                      <Icon name="arrowUpRight" size={18} className="text-faint" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-medium text-white"
                >
                  Request a project
                  <Icon name="arrow" size={15} />
                </Link>
                <p className="font-mono text-[11px] leading-relaxed text-faint">{company.workingModel}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
