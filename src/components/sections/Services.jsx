import { ArrowUpRight } from "lucide-react";
import { bentoServices } from "../../data/siteData.jsx";
import DeviceShowcase from "../DeviceShowcase.jsx";
import GlassSurface from "../GlassSurface.jsx";
import { ScrollReveal } from "../ScrollReveal.jsx";
import { DocumentGlass, KeyGlass, LocationGlass, VillaGlass } from "../IsometricIllustrations.jsx";

const VILLA_GOLDEN_HOUR =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85";

const illustrations = {
  villa: VillaGlass,
  document: DocumentGlass,
  key: KeyGlass,
  location: LocationGlass,
};

function LearnMore({ href = "#contact" }) {
  return (
    <a href={href} className="btn-learn-more">
      Learn More
      <ArrowUpRight size={14} />
    </a>
  );
}

function BentoServiceCard({ service, index }) {
  const Illustration = illustrations[service.illustration];

  return (
    <ScrollReveal className={service.span} delay={index * 0.07} y={28}>
      <GlassSurface className="bento-card glass-bento-light h-full">
        <div className="bento-card__float">
          <Illustration className="bento-illustration" />
        </div>
        <div className="bento-card__content">
          <span className="bento-card__tag">{service.tag}</span>
          <h3 className="bento-card__title font-serif">{service.title}</h3>
          <p className="bento-card__desc">{service.description}</p>
          <LearnMore />
        </div>
      </GlassSurface>
    </ScrollReveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-cinematic">
      <div className="mx-auto max-w-7xl px-5">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="luxury-kicker">Services & Featured Properties</span>
          <h2 className="section-heading mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">
            Everything you need to <span className="text-gold-bright">close with confidence</span>
          </h2>
        </ScrollReveal>

        <DeviceShowcase>
          <div className="light-panel">
            <div className="light-panel__blob light-panel__blob--pink" aria-hidden />
            <div className="light-panel__blob light-panel__blob--blue" aria-hidden />
            <div className="light-panel__blob light-panel__blob--lavender" aria-hidden />

            <div className="light-panel__inner">
              <ScrollReveal className="mb-8 text-center" delay={0.05}>
                <span className="luxury-kicker luxury-kicker--dark">Our Services</span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-light-heading md:text-3xl">
                  Premium advisory, beautifully organized
                </h3>
              </ScrollReveal>

              <div className="bento-grid">
                {bentoServices.map((service, index) => (
                  <BentoServiceCard key={service.title} service={service} index={index} />
                ))}

                <ScrollReveal className="bento-card--villa" delay={0.28} y={28}>
                  <GlassSurface className="bento-card bento-card--villa glass-bento-light h-full">
                    <img
                      src={VILLA_GOLDEN_HOUR}
                      alt="Luxury home exterior with pool at golden hour"
                      className="bento-card__photo"
                      loading="lazy"
                    />
                    <div className="bento-card__photo-overlay">
                      <span className="bento-card__tag">Featured</span>
                      <h3 className="bento-card__title font-serif">Luxury Villa with Pool</h3>
                      <p className="bento-card__desc">
                        Warm golden-hour exteriors and resort-style living across Kerala&apos;s finest addresses.
                      </p>
                      <LearnMore href="#properties" />
                    </div>
                  </GlassSurface>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </DeviceShowcase>
      </div>
    </section>
  );
}
