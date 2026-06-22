import { CheckCircle2 } from "lucide-react";
import GlassSurface from "../GlassSurface.jsx";
import { ScrollReveal } from "../ScrollReveal.jsx";
import { stats, trustPoints } from "../../data/siteData.jsx";

export default function About() {
  return (
    <section id="about" className="section section--cinematic">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
        <ScrollReveal>
          <span className="luxury-kicker">About Us</span>
          <h2 className="section-heading mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Trivandrum&apos;s trusted{" "}
            <span className="text-gold-bright">real estate consultants</span>
          </h2>
          <p className="section-heading__lead mt-5 text-base">
            Land for Sale Vizhinjam · House for Sale Karamana · Flats Kowdiar & Pattom · Villas near Technopark
          </p>
          <div className="mt-6 space-y-4 text-sm leading-7 text-on-dark-soft">
            <p>
              Real Estate World Kerala is a premium property consultancy with deep experience across residential villas,
              luxury apartments, commercial buildings, waterfront land, and investment-grade plots in Kerala.
            </p>
            <p>
              We combine local market expertise with a modern, transparent buying experience — verified listings,
              legal support, and fast contact paths for phone, email, and WhatsApp.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustPoints.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-secondary">
                <CheckCircle2 className="text-gold-bright" size={16} />
                {item}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map(({ icon: Icon, value, label }, index) => (
            <ScrollReveal key={label} delay={index * 0.08} y={24}>
              <GlassSurface className="lux-card-dark p-6 text-center h-full">
                <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-white/6 text-gold-bright">
                  <Icon size={22} />
                </div>
                <div className="font-serif text-3xl font-semibold text-body">{value}</div>
                <div className="mt-1 text-sm text-tertiary">{label}</div>
              </GlassSurface>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
