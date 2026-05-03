import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/siteData.jsx";
import { SectionTitle } from "../ui.jsx";

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section bg-(--section-tint)">
      <div className="mx-auto max-w-4xl px-5">
        <SectionTitle kicker="Frequently Asked Questions" title={'Property Buying <span class="text-gradient">Guide</span>'}>
          Common questions for land, flats, NRI purchases, and Trivandrum property documentation.
        </SectionTitle>
        <div className="space-y-3">
          {faqs.map(({ question, answer }, index) => (
            <div key={question} className="lux-card p-0">
              <button
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-(--text)"
                onClick={() => setActive(active === index ? -1 : index)}
              >
                {question}
                <ChevronDown className={`shrink-0 text-gold transition ${active === index ? "rotate-180" : ""}`} />
              </button>
              {active === index && <p className="px-5 pb-5 text-sm leading-7 text-(--muted)">{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
