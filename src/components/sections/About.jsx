import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { stats, trustPoints } from "../../data/siteData.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">About Us</span>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-(--text) md:text-6xl">
            Trivandrum's Trusted <span className="text-gradient">Real Estate Consultants</span>
          </h2>
          <p className="mt-6 text-lg text-(--muted)">Land for Sale Vizhinjam | House for Sale Karamana | Flats Kowdiar & Pattom | Villas near Technopark</p>
          <div className="mt-7 space-y-5 leading-8 text-(--muted)">
            <p>
              Real Estate World Kerala is a premium property consultancy with deep experience across residential villas, luxury apartments,
              commercial buildings, waterfront land, and investment-grade plots in Kerala.
            </p>
            <p>
              The experience mirrors the original site: dark luxury styling, gold accents, animated cards, buyer-first service blocks, local
              area coverage, and fast contact paths for phone, email, and WhatsApp.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustPoints.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-semibold text-(--muted)">
                <CheckCircle2 className="text-gold" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {stats.map(({ icon: Icon, value, label }, index) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="lux-card text-center">
              <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-gold/20 bg-gold/10">
                <Icon className="text-gold" size={30} />
              </div>
              <div className="font-serif text-5xl font-bold text-gradient">{value}</div>
              <div className="mt-2 font-serif text-xl font-semibold text-(--text)">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
