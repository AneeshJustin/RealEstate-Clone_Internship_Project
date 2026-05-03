import { MapPin } from "lucide-react";
import { areas, services } from "../../data/siteData.jsx";
import { SectionTitle } from "../ui.jsx";

export default function Services() {
  return (
    <section id="services" className="section bg-(--section-tint)">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle kicker="Our Services" title={'Complete <span class="text-gradient">Real Estate</span> Solutions'}>
          From buying your dream home to strategic investment advice, the page covers the core services buyers expect.
        </SectionTitle>
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map(({ icon: Icon, title, description, features }) => (
            <div key={title} className="lux-card flex gap-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gold/10">
                <Icon className="text-gold" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-(--text)">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-(--muted)">{description}</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {features.map((feature) => (
                    <span key={feature} className="flex items-center gap-2 text-sm text-(--muted)">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h3 className="text-center font-serif text-4xl font-bold text-(--text)">
            Areas We Serve in <span className="text-gradient">Trivandrum</span>
          </h3>
          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {areas.map(([name, highlight]) => (
              <div key={name} className="lux-card p-4 text-center">
                <MapPin className="mx-auto mb-2 text-gold/80" size={18} />
                <div className="font-serif text-lg font-bold text-(--text)">{name}</div>
                <div className="text-xs text-(--muted-2)">{highlight}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
