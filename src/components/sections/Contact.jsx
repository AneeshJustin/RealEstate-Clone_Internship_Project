import { MessageCircle } from "lucide-react";
import { DEMO_CONTACT } from "../../data/contactPlaceholders.js";
import { contactItems } from "../../data/siteData.jsx";
import { Button, SectionTitle } from "../ui.jsx";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle kicker="Contact Us" title={'Find Your Dream Property in <span class="text-gradient">Trivandrum</span>'}>
          Land for sale near Vizhinjam Seaport | House for sale in Karamana | Premium flats in Kowdiar, Pattom, Technopark.
        </SectionTitle>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            {contactItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="lux-card flex items-start gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gold/20 bg-gold/10">
                  <Icon size={18} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-(--text)">{title}</h3>
                  <p className="mt-1 text-sm text-(--muted-2)">{text}</p>
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${DEMO_CONTACT.whatsAppDigits}`} className="btn btn-primary w-full">
              <MessageCircle size={18} />
              Quick WhatsApp Chat
            </a>
          </div>
          <form className="lux-card space-y-4 lg:col-span-2" onSubmit={(event) => event.preventDefault()}>
            <h3 className="font-serif text-2xl font-bold text-(--text)">Send us a Message</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="field" placeholder="Full name" />
              <input className="field" placeholder="Phone number" />
              <input className="field" placeholder="Email address" />
              <select className="field">
                <option>Property type</option>
                <option>Residential House</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>Land / Plot</option>
              </select>
            </div>
            <input className="field" placeholder="Budget range, e.g. Rs 50 Lakhs - Rs 1 Crore" />
            <textarea className="field min-h-32" placeholder="Tell us about your property requirements..." />
            <Button className="w-full justify-center">Send Message</Button>
          </form>
        </div>
        <div className="lux-card mt-10 p-5">
          <div className="h-80 overflow-hidden rounded-xl border border-(--border)">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125718.43863435812!2d76.8344!3d8.5241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805bbcd47%3A0x15439fab5c5c81cb!2sThiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
              title="Real Estate World Kerala Office Location"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
