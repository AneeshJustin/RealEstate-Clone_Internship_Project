import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/siteData.jsx";
import GlassSurface from "../GlassSurface.jsx";
import { ScrollReveal, SectionTitle } from "../ui.jsx";

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section section--cinematic">
      <div className="mx-auto max-w-4xl px-5">
        <SectionTitle kicker="Frequently Asked Questions" title={'Property Buying <span class="text-gold-bright">Guide</span>'}>
          Common questions for land, flats, NRI purchases, and Trivandrum property documentation.
        </SectionTitle>
        <div className="space-y-3">
          {faqs.map(({ question, answer }, index) => (
            <ScrollReveal key={question} delay={index * 0.06} y={20}>
              <GlassSurface className="lux-card p-0">
                <button
                  className="relative z-10 flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-body"
                  onClick={() => setActive(active === index ? -1 : index)}
                >
                  {question}
                  <ChevronDown className={`shrink-0 text-gold transition ${active === index ? "rotate-180" : ""}`} />
                </button>
                {active === index && <p className="relative z-10 px-5 pb-5 text-sm leading-7 text-secondary">{answer}</p>}
              </GlassSurface>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
