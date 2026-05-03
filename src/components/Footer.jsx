import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { DEMO_CONTACT } from "../data/contactPlaceholders.js";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Properties", href: "#properties" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Luxury Apartments", href: "#properties" },
  { label: "Villas & Houses", href: "#properties" },
  { label: "Land / Plots", href: "#properties" },
  { label: "NRI Assistance", href: "#contact" },
  { label: "Property Consultation", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-(--border) bg-(--surface)/70 px-5 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 py-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
              <MapPin size={20} />
            </div>
            <div>
              <div className="font-serif text-2xl font-extrabold leading-tight text-gradient">Real Estate World Kerala</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-(--muted-2)">Premium property consultancy</div>
            </div>
          </div>

          <p className="mt-4 max-w-md text-sm leading-7 text-(--muted)">
            Discover luxury apartments, villas, houses, and investment-grade land across Trivandrum. Fast shortlisting, verified listings, and
            buyer-first guidance.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${DEMO_CONTACT.phoneTelHref}`}
              className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface-2) px-4 py-2 text-sm font-semibold text-(--text) transition hover:border-gold/30"
            >
              <Phone size={16} className="text-gold" />
              {DEMO_CONTACT.phoneLabel}
            </a>
            <a
              href={`mailto:${DEMO_CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface-2) px-4 py-2 text-sm font-semibold text-(--text) transition hover:border-gold/30"
            >
              <Mail size={16} className="text-gold" />
              Email us
            </a>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <a
              aria-label="Company website"
              href="#home"
              className="icon-btn inline-flex h-11 w-11 items-center justify-center transition hover:border-gold/30 hover:bg-gold/10 hover:text-gold"
            >
              <Globe size={18} />
            </a>
            <a
              aria-label="View listings"
              href="#properties"
              className="icon-btn inline-flex h-11 w-11 items-center justify-center transition hover:border-gold/30 hover:bg-gold/10 hover:text-gold"
            >
              <ArrowUpRight size={18} />
            </a>
            <a
              aria-label="Contact"
              href="#contact"
              className="icon-btn inline-flex h-11 w-11 items-center justify-center transition hover:border-gold/30 hover:bg-gold/10 hover:text-gold"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-(--muted-2)">Quick links</div>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm font-semibold text-(--muted) transition hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-(--muted-2)">Services</div>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm font-semibold text-(--muted) transition hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-(--muted-2)">Newsletter</div>
            <p className="mt-4 text-sm leading-7 text-(--muted)">
              Get new listings and market insights. No spam — unsubscribe anytime.
            </p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input className="field h-11 flex-1" placeholder="Email" />
              <button type="submit" className="btn btn-primary h-11 px-4 py-0">
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-xs text-(--muted-2)">By subscribing you agree to receive updates.</p>
          </div>
        </div>
      </div>

      <div className="border-t border-(--border)">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 py-5 text-center text-xs text-(--muted-2) sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Real Estate World Kerala. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end">
            <a className="font-semibold transition hover:text-gold" href="#">
              Privacy
            </a>
            <a className="font-semibold transition hover:text-gold" href="#">
              Terms
            </a>
            <a className="font-semibold transition hover:text-gold" href="#contact">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
