"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CONTACT_HREF, EMAIL, LOCATION, NAV_LINKS, SOCIALS } from "./data";
import { ArrowUpRight, BrandMark, CloseIcon, MailIcon, MenuIcon, SocialIcon } from "./icons";
import { loopTransition } from "./motion";

const NAV_SPRING = { type: "spring", stiffness: 260, damping: 34, mass: 1 } as const;

const SECTION_IDS = NAV_LINKS.filter((l) => l.href.startsWith("#")).map((l) => l.href.slice(1));

/** Smooth-scrolls to a section (or the top for "/") and keeps the URL hash in step. */
function scrollToHref(href: string) {
  if (href === "/" || href === "#top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname);
    return;
  }
  const el = document.getElementById(href.slice(1));
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", href);
}

/** The id of the section currently under the nav, or "" above the first one. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const active = useActiveSection();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // Compact on scroll; tuck away when scrolling down, come back when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 160) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  // Esc closes the menu; the page behind it doesn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const go = useCallback(
    (href: string) => (e: React.MouseEvent) => {
      e.preventDefault();
      setOpen(false);
      setHidden(false);
      // Let the body unlock before scrolling, or the scroll is swallowed.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToHref(href)));
    },
    [],
  );

  return (
    <div className="sticky top-0 z-30 h-[72px] w-full desk:h-[92px]">
      {/* Dim the page behind the open menu */}
      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 cursor-default bg-[rgba(7,10,31,0.6)] backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <motion.nav
        aria-label="Main"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ type: "spring", stiffness: 380, damping: 40 }}
        className={cn(
          "absolute inset-x-0 top-0 px-5 transition-[background-color,box-shadow,backdrop-filter] duration-300 desk:px-10",
          scrolled || open
            ? "bg-[rgba(17,23,53,0.82)] shadow-[inset_0_-1px_0_rgba(255,179,107,0.16),0_12px_32px_-16px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "bg-ink shadow-[inset_0_-1px_0_rgba(255,179,107,0.1)]",
        )}
      >
        {/* Header row */}
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between gap-6 transition-[height] duration-300",
            scrolled ? "h-[64px] desk:h-[72px]" : "h-[72px] desk:h-[92px]",
          )}
        >
          <Link
            href="/"
            onClick={go("/")}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Ayush Chowdhury, back to top"
          >
            <BrandMark className="transition-transform duration-500 ease-framer group-hover:-translate-y-0.5" />
            <span
              className={cn(
                "leading-none font-bold tracking-[-0.01em] text-glow transition-[font-size] duration-300",
                scrolled ? "text-[26px]" : "text-[32px]",
              )}
            >
              AYUSH
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={CONTACT_HREF}
              className="t-ui hidden h-11 items-center rounded-full bg-glow px-5 whitespace-nowrap text-ink transition-colors duration-300 hover:bg-[#ffcf9e] tab:inline-flex desk:h-12 desk:px-6"
            >
              Get in touch
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "flex h-11 cursor-pointer items-center gap-2.5 rounded-full border pr-3.5 pl-4 transition-colors duration-300 desk:h-12 desk:pr-[18px] desk:pl-5",
                open
                  ? "border-glow bg-glow text-ink"
                  : "border-[rgba(255,179,107,0.55)] text-glow hover:bg-[rgb(35,45,100)]",
              )}
            >
              <span className="t-ui">{open ? "Close" : "Menu"}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#e27a3f] to-glow"
        />

        {/* Drawer: overlays the page, so closing it never shifts the layout */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="site-menu"
              key="drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={NAV_SPRING}
              className="absolute inset-x-0 top-full overflow-hidden bg-[rgba(17,23,53,0.97)] px-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl desk:px-10"
            >
              <div className="mx-auto flex max-h-[calc(100dvh-72px)] max-w-[1440px] flex-col gap-8 overflow-y-auto pt-6 pb-8 shadow-[inset_0_1px_0_rgba(255,179,107,0.14)] desk:flex-row desk:gap-16 desk:pt-10 desk:pb-12">
                <ul className="flex w-full flex-col desk:w-auto desk:flex-1">
                  {NAV_LINKS.map((link, i) => {
                    const isActive = link.href === "/" ? active === "" : active === link.href.slice(1);
                    return (
                      <motion.li
                        key={link.num}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 * i + 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <a
                          href={link.href}
                          onClick={go(link.href)}
                          aria-current={isActive ? "true" : undefined}
                          className="group flex w-full items-center gap-3.5 py-1.5 shadow-[inset_0_-1px_0_rgba(255,179,107,0.14)] desk:gap-5 desk:py-2"
                        >
                          <span className={cn("t-label w-10 shrink-0", isActive ? "text-glow" : "text-glow-dim")}>
                            {link.num}
                          </span>
                          <span
                            className={cn(
                              "flex-1 text-[34px] leading-none font-extrabold tracking-[-0.02em] uppercase transition-[color,transform] duration-300 ease-framer group-hover:translate-x-3 desk:text-[52px]",
                              isActive ? "text-glow" : "text-glow-dim group-hover:text-glow",
                            )}
                          >
                            {link.label}
                          </span>
                          <ArrowUpRight
                            size={28}
                            className="shrink-0 text-glow opacity-40 transition-[opacity,transform] duration-300 group-hover:rotate-45 group-hover:opacity-100"
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="flex w-full flex-col gap-6 desk:w-[340px] desk:shrink-0">
                  <div className="relative hidden h-[260px] w-full overflow-hidden rounded-lg desk:block">
                    <Image src="/sites/ayush/avatar.webp" alt="Ayush Chowdhury" fill sizes="340px" className="object-cover" />
                  </div>
                  <div className="flex w-fit items-center gap-2.5 rounded-full bg-[rgba(255,179,107,0.1)] px-3.5 py-2">
                    <motion.span
                      className="size-2 rounded-full bg-glow"
                      animate={{ opacity: 0.2, scale: 1.6 }}
                      transition={loopTransition(0.9)}
                    />
                    <span className="t-label text-glow">Open to internships & freelance</span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <span className="t-label text-glow-dim">Get in touch</span>
                    <a href={`mailto:${EMAIL}`} className="t-link flex items-center gap-2 text-[22px] leading-[1.1] font-semibold">
                      <MailIcon size={20} />
                      {EMAIL}
                    </a>
                    <span className="t-ui text-glow-dim">{LOCATION}</span>
                  </div>
                  <div className="flex gap-2">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={s.name}
                        title={s.name}
                        className="flex size-11 items-center justify-center rounded-full border border-[rgba(255,179,107,0.35)] text-glow transition-colors duration-200 hover:border-glow hover:bg-glow hover:text-ink"
                      >
                        <SocialIcon name={s.name} size={19} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
