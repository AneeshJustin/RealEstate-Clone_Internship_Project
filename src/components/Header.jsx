import { useEffect, useMemo, useState } from "react";
import { Building2, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { DEMO_CONTACT } from "../data/contactPlaceholders.js";
import { navItems } from "../data/siteData.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const sections = useMemo(() => navItems.map((item) => item.toLowerCase()), []);

  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id);
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.2, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const closeIfDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeIfDesktop);
    closeIfDesktop();
    return () => mq.removeEventListener("change", closeIfDesktop);
  }, []);

  const scrollTo = (item) => {
    setOpen(false);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-(--border) bg-(--surface)/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <button onClick={() => scrollTo("Home")} className="flex items-center gap-3 text-left">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
            <Building2 size={24} />
          </span>
          <span>
            <span className="block font-serif text-xl font-bold leading-none text-gradient">Real Estate World</span>
            <span className="text-xs uppercase tracking-[0.25em] text-(--muted-2)">Kerala</span>
          </span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`nav-link ${activeSection === item.toLowerCase() ? "text-gold" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="icon-btn inline-flex items-center justify-center"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${DEMO_CONTACT.phoneTelHref}`} className="inline-flex items-center gap-2 text-sm font-semibold text-(--muted)">
              <Phone size={16} className="text-gold" />
              {DEMO_CONTACT.phoneLabel}
            </a>
            <a href={`https://wa.me/${DEMO_CONTACT.whatsAppDigits}`} className="btn btn-primary px-5 py-2.5">
              WhatsApp
            </a>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              className="icon-btn inline-flex items-center justify-center"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="border-t border-(--border) bg-(--surface) px-5 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Theme</span>
            <button
              type="button"
              className="icon-btn inline-flex items-center justify-center"
              aria-label="Toggle theme"
              onClick={toggleTheme}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`block w-full py-3 text-left text-sm font-semibold ${activeSection === item.toLowerCase() ? "text-gold" : "text-(--muted)"}`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
