import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import GlassSurface from "../GlassSurface.jsx";
import { DEMO_CONTACT } from "../../data/contactPlaceholders.js";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85";

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  return (
    <section id="home" ref={ref} className="hero-cinematic relative min-h-[92vh] overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src={HERO_IMAGE}
          alt="Luxury villa exterior"
          className="h-[115%] w-full object-cover will-change-transform"
          style={reduced ? undefined : { y: imageY, scale: imageScale }}
        />
        <div className="hero-cinematic__scrim absolute inset-0" />
        <div className="hero-cinematic__vignette absolute inset-0" />
      </div>

      <motion.div
        className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-end px-5 pb-16 pt-28 sm:items-center sm:pb-20 sm:pt-32"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <GlassSurface className="hero-glass-card">
            <p className="hero-glass-card__eyebrow">Real Estate World Kerala</p>
            <h1 className="hero-glass-card__title font-serif">Find Your Next Address</h1>
            <p className="hero-glass-card__sub">
              Premium villas, apartments, and investment properties across Trivandrum — curated by trusted local advisors.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" className="btn-pill btn-pill--solid">
                Book a Viewing
              </a>
              <a href="#properties" className="btn-pill btn-pill--ghost">
                View Listings
              </a>
            </div>
            <p className="mt-6 text-xs text-on-dark-soft">
              RERA registered · {DEMO_CONTACT.phoneLabel}
            </p>
          </GlassSurface>
        </motion.div>
      </motion.div>
    </section>
  );
}
