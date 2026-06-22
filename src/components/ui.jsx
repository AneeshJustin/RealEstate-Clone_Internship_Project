import { motion, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal.jsx";

export function Button({ children, variant = "primary", className = "", ...props }) {
  return (
    <button className={`btn ${variant === "ghost" ? "btn-ghost" : "btn-primary"} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function SectionTitle({ kicker, title, children }) {
  const reduced = useReducedMotion();

  const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  if (reduced) {
    return (
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="luxury-kicker">{kicker}</span>
        <h2 className="section-heading mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl" dangerouslySetInnerHTML={{ __html: title }} />
        {children && <p className="section-heading__lead mt-5 text-base leading-7">{children}</p>}
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto mb-14 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
    >
      <motion.span className="luxury-kicker" variants={item} custom={0}>
        {kicker}
      </motion.span>
      <motion.h2
        className="section-heading mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl"
        dangerouslySetInnerHTML={{ __html: title }}
        variants={item}
        custom={1}
      />
      {children && (
        <motion.p className="section-heading__lead mt-5 text-base leading-7" variants={item} custom={2}>
          {children}
        </motion.p>
      )}
    </motion.div>
  );
}

export { ScrollReveal };
