import { useEffect, useMemo, useState } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { Box, Building2, Mail, Menu, Shield, Sparkles, X } from "lucide-react";
import { navItems } from "../data/siteData.jsx";

const navIcons = {
  home: Sparkles,
  services: Box,
  listings: Building2,
  about: Shield,
  contact: Mail,
};

const SECTION_IDS = navItems.map((item) => item.id);

function getSectionElements() {
  return SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
}

function pickActiveFromScroll(elements) {
  const marker = window.scrollY + window.innerHeight * 0.32;

  let active = elements[0]?.id ?? SECTION_IDS[0];

  for (const el of elements) {
    if (el.offsetTop <= marker) active = el.id;
  }

  const doc = document.documentElement;
  const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 4;
  if (atBottom && elements.length) {
    active = elements[elements.length - 1].id;
  }

  return active;
}

function GradientMark({ className = "" }) {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="36" y2="36">
          <stop offset="0%" stopColor="#e5c24a" />
          <stop offset="45%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#logo-grad)" />
      <path d="M10 24 L18 12 L26 24 Z" fill="rgba(255,255,255,0.9)" />
      <rect x="14" y="22" width="8" height="6" rx="1" fill="rgba(3,3,4,0.35)" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();
  const dockBlur = useTransform(scrollY, [0, 120], [14, 22]);
  const dockBg = useTransform(scrollY, [0, 120], [0.94, 0.98]);
  const dockBackdrop = useMotionTemplate`blur(${dockBlur}px)`;
  const dockBackground = useMotionTemplate`rgba(16, 16, 20, ${dockBg})`;

  const sectionOrder = useMemo(() => [...SECTION_IDS], []);

  useEffect(() => {
    const elements = getSectionElements();
    if (!elements.length) return;

    const sorted = [...elements].sort((a, b) => a.offsetTop - b.offsetTop);
    const visibility = new Map(SECTION_IDS.map((id) => [id, 0]));

    const updateActive = () => {
      let bestId = null;
      let bestRatio = 0;

      for (const id of sectionOrder) {
        const ratio = visibility.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestRatio >= 0.08 && bestId) {
        setActiveSection(bestId);
        return;
      }

      setActiveSection(pickActiveFromScroll(sorted));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        updateActive();
      },
      {
        rootMargin: "-12% 0px -52% 0px",
        threshold: [0, 0.08, 0.15, 0.25, 0.4, 0.6, 0.85, 1],
      }
    );

    sorted.forEach((el) => observer.observe(el));

    const onScroll = () => updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionOrder]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const closeIfDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeIfDesktop);
    closeIfDesktop();
    return () => mq.removeEventListener("change", closeIfDesktop);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="nav-dock-header fixed inset-x-0 top-0 z-50 px-4 pt-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="nav-dock-header__brand hidden items-center gap-2.5 sm:flex"
          aria-label="Real Estate World Kerala home"
        >
          <GradientMark />
          <span className="hidden font-semibold leading-none text-white md:block">Real Estate World</span>
        </button>

        <motion.nav
          className="nav-dock mx-auto lg:mx-0"
          style={{
            backdropFilter: dockBackdrop,
            WebkitBackdropFilter: dockBackdrop,
            backgroundColor: dockBackground,
          }}
          aria-label="Main navigation"
        >
          <div className="nav-dock__rim" aria-hidden />
          <div className="nav-dock__items hidden lg:flex">
            {navItems.map((item) => {
              const Icon = navIcons[item.icon] ?? Sparkles;
              const active = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`nav-dock__item ${active ? "nav-dock__item--active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={15} strokeWidth={2.25} className="nav-dock__icon" aria-hidden />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="nav-dock__menu-btn lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.nav>

        <a href="#contact" className="btn-pill btn-pill--solid btn-pill--sm hidden shrink-0 lg:inline-flex">
          Schedule Tour
        </a>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="nav-dock-drawer mx-auto mt-3 max-w-md px-4 lg:hidden"
        >
          <div className="nav-dock nav-dock--drawer">
            <div className="nav-dock__rim" aria-hidden />
            <div className="nav-dock__items nav-dock__items--stack">
              {navItems.map((item) => {
                const Icon = navIcons[item.icon] ?? Sparkles;
                const active = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`nav-dock__item nav-dock__item--stack ${active ? "nav-dock__item--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon size={16} strokeWidth={2.25} className="nav-dock__icon" aria-hidden />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <a href="#contact" className="btn-pill btn-pill--solid btn-pill--sm mt-3 w-full justify-center">
              Schedule Tour
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
