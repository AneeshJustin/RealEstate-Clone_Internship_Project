import { ArrowUpRight, CalendarClock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DEMO_CONTACT } from "../../data/contactPlaceholders.js";
import GlassSurface from "../GlassSurface.jsx";
import { ScrollReveal, SectionTitle } from "../ui.jsx";

const contactChannels = [
  {
    icon: Phone,
    label: "Call us",
    value: DEMO_CONTACT.phoneLabel,
    href: `tel:${DEMO_CONTACT.phoneTelHref}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: DEMO_CONTACT.email,
    href: `mailto:${DEMO_CONTACT.email}`,
  },
  {
    icon: CalendarClock,
    label: "Hours",
    value: "Mon–Sat, 9 AM – 7 PM",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Trivandrum, Kerala",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--cinematic">
      <div className="mx-auto max-w-5xl px-5">
        <SectionTitle kicker="Contact" title={'Let&apos;s find your <span class="text-gold-bright">perfect property</span>'}>
          Speak with our advisors — we respond within one business day.
        </SectionTitle>

        <div className="contact-layout">
          <ScrollReveal>
            <GlassSurface className="contact-panel">
              <h3 className="contact-panel__title font-serif">Get in touch</h3>
              <p className="contact-panel__lead">
                Phone, WhatsApp, or the form — whichever is easiest for you.
              </p>

              <ul className="contact-channels">
                {contactChannels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="contact-channel">
                        <span className="contact-channel__icon">
                          <Icon size={17} />
                        </span>
                        <span>
                          <span className="contact-channel__label">{label}</span>
                          <span className="contact-channel__value">{value}</span>
                        </span>
                      </a>
                    ) : (
                      <div className="contact-channel">
                        <span className="contact-channel__icon">
                          <Icon size={17} />
                        </span>
                        <span>
                          <span className="contact-channel__label">{label}</span>
                          <span className="contact-channel__value">{value}</span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              <a href={`https://wa.me/${DEMO_CONTACT.whatsAppDigits}`} className="btn-pill btn-pill--solid contact-panel__whatsapp">
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </GlassSurface>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <GlassSurface as="form" className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h3 className="contact-form__title font-serif">Send a message</h3>
              <div className="contact-form__fields">
                <input className="field" placeholder="Your name" required />
                <input className="field" type="tel" placeholder="Phone number" required />
                <input className="field" type="email" placeholder="Email address" />
                <select className="field" defaultValue="">
                  <option value="" disabled>
                    Property interest
                  </option>
                  <option>Villa / House</option>
                  <option>Apartment</option>
                  <option>Land / Plot</option>
                  <option>Not sure yet</option>
                </select>
                <textarea className="field contact-form__message" placeholder="What are you looking for?" rows={4} />
              </div>
              <button type="submit" className="btn-pill btn-pill--solid contact-form__submit">
                Send message
                <ArrowUpRight size={15} />
              </button>
            </GlassSurface>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.12}>
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125718.43863435812!2d76.8344!3d8.5241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805bbcd47%3A0x15439fab5c5c81cb!2sThiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
              title="Office location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
