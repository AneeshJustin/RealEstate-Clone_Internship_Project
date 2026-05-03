import { motion } from "framer-motion";
import { MessageCircle, Search, ShieldCheck } from "lucide-react";
import { DEMO_CONTACT } from "../../data/contactPlaceholders.js";
import { stats } from "../../data/siteData.jsx";
import { upload } from "../../utils/assets";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[88vh] overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0">
        <img src={upload("2ae248dd-088d-46df-a91e-53bc8159f7fa.webp")} alt="Kerala premium property" className="h-full w-full object-cover opacity-30" />
        <div className="hero-overlay absolute inset-0" />
      </div>
      <div className="noise absolute inset-0" />

      <div className="relative z-10 mx-auto grid min-h-[calc(88vh-7rem)] max-w-7xl items-center gap-10 px-5 pb-14 sm:pb-20 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <ShieldCheck size={16} />
            RERA Registered Property Dealer
          </div>
          <h1 className="max-w-4xl font-serif text-[2.6rem] font-bold leading-[0.98] text-(--text) sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Real Estate <span className="text-gradient">World Kerala</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-(--muted) sm:text-lg sm:leading-8">
            Premium flats, luxury apartments, houses, villas, and land across Trivandrum, Vizhinjam, Kowdiar, Pattom, and Technopark.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#properties" className="btn btn-primary">
              <Search size={18} />
              Explore Properties
            </a>
            <a href={`https://wa.me/${DEMO_CONTACT.whatsAppDigits}`} className="btn btn-ghost">
              <MessageCircle size={18} />
              Book Consultation
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="glass-panel p-5">
          <img
            src={upload("aed9a335-276c-49a5-b5d6-feac1c074fec.png")}
            alt="Featured Kerala home"
            className="h-56 w-full rounded-xl object-cover sm:h-72 lg:h-80"
            loading="lazy"
          />
          <div className="grid grid-cols-2 gap-3 pt-5">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-xl border border-(--border) bg-(--surface-2) p-4">
                <Icon className="mb-3 text-gold" size={22} />
                <div className="font-serif text-3xl font-bold text-gradient">{value}</div>
                <div className="text-xs text-(--muted-2)">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
