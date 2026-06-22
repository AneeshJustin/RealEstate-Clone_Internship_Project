import { motion } from "framer-motion";

const float = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
  },
};

export function VillaGlass({ className = "" }) {
  return (
    <motion.svg viewBox="0 0 140 110" fill="none" className={className} variants={float} animate="animate" aria-hidden>
      <defs>
        <linearGradient id="villa-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
          <stop offset="100%" stopColor="rgba(186,230,253,0.65)" />
        </linearGradient>
      </defs>
      <path d="M70 10 L118 38 L118 72 L70 100 L22 72 L22 38 Z" fill="url(#villa-glass)" stroke="rgba(255,255,255,0.5)" />
      <path d="M70 10 L118 38 L70 54 L22 38 Z" fill="rgba(255,255,255,0.55)" />
      <path d="M42 52 L70 38 L98 52 L70 66 Z" fill="rgba(199,210,254,0.5)" />
      <rect x="58" y="54" width="24" height="18" rx="2" fill="rgba(255,255,255,0.35)" />
    </motion.svg>
  );
}

export function KeyGlass({ className = "" }) {
  return (
    <motion.svg viewBox="0 0 120 110" fill="none" className={className} variants={float} animate="animate" aria-hidden>
      <defs>
        <linearGradient id="key-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(252,231,243,0.9)" />
          <stop offset="100%" stopColor="rgba(221,214,254,0.75)" />
        </linearGradient>
      </defs>
      <circle cx="38" cy="38" r="22" fill="url(#key-glass)" stroke="rgba(255,255,255,0.45)" />
      <circle cx="38" cy="38" r="10" fill="rgba(255,255,255,0.4)" />
      <path d="M56 38 H98 V48 H76 V58 H88 V68 H66 V48 H56 Z" fill="url(#key-glass)" stroke="rgba(255,255,255,0.4)" />
    </motion.svg>
  );
}

export function DocumentGlass({ className = "" }) {
  return (
    <motion.svg viewBox="0 0 110 120" fill="none" className={className} variants={float} animate="animate" aria-hidden>
      <defs>
        <linearGradient id="doc-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="100%" stopColor="rgba(186,230,253,0.7)" />
        </linearGradient>
      </defs>
      <path d="M24 8 H70 L86 24 V112 H24 Z" fill="url(#doc-glass)" stroke="rgba(255,255,255,0.5)" />
      <path d="M70 8 V24 H86" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.35)" />
      <line x1="36" y1="44" x2="74" y2="44" stroke="rgba(148,163,184,0.45)" strokeWidth="3" strokeLinecap="round" />
      <line x1="36" y1="58" x2="68" y2="58" stroke="rgba(148,163,184,0.35)" strokeWidth="3" strokeLinecap="round" />
      <line x1="36" y1="72" x2="74" y2="72" stroke="rgba(148,163,184,0.35)" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  );
}

export function LocationGlass({ className = "" }) {
  return (
    <motion.svg viewBox="0 0 100 120" fill="none" className={className} variants={float} animate="animate" aria-hidden>
      <defs>
        <linearGradient id="pin-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(221,214,254,0.9)" />
          <stop offset="100%" stopColor="rgba(252,207,232,0.75)" />
        </linearGradient>
      </defs>
      <path d="M50 8 C32 8 18 24 18 42 C18 64 50 104 50 104 C50 104 82 64 82 42 C82 24 68 8 50 8 Z" fill="url(#pin-glass)" stroke="rgba(255,255,255,0.45)" />
      <circle cx="50" cy="42" r="14" fill="rgba(255,255,255,0.5)" />
      <circle cx="50" cy="42" r="6" fill="rgba(199,210,254,0.6)" />
    </motion.svg>
  );
}
