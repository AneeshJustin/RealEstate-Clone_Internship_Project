import { useEffect, useMemo, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "../context/ThemeContext.jsx";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const onChange = () => setReduced(Boolean(mq.matches));
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}

export default function Background() {
  const { isDark } = useTheme();
  const reduced = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 50, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 50, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduced) return;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 28;
      const ny = (e.clientY / window.innerHeight - 0.5) * 28;
      x.set(nx);
      y.set(ny);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, x, y]);

  const orbA = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;
  const orbB = useMotionTemplate`translate3d(${-sx}px, ${sy}px, 0)`;
  const orbC = useMotionTemplate`translate3d(${sx}px, ${-sy}px, 0)`;

  const variant = useMemo(
    () => ({
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.6 } },
    }),
    []
  );

  return (
    <div className="site-bg" aria-hidden="true">
      <div className="site-bg__base" />

      {/* Blur orbs */}
      <motion.div
        {...variant}
        className="site-bg__orb site-bg__orb--a"
        style={{ transform: reduced ? undefined : orbA }}
      />
      <motion.div
        {...variant}
        className="site-bg__orb site-bg__orb--b"
        style={{ transform: reduced ? undefined : orbB }}
      />
      <motion.div
        {...variant}
        className="site-bg__orb site-bg__orb--c"
        style={{ transform: reduced ? undefined : orbC }}
      />

      {/* Subtle premium grain + vignette */}
      <div className={`site-bg__vignette ${isDark ? "site-bg__vignette--dark" : "site-bg__vignette--light"}`} />
      <div className="site-bg__noise" />
    </div>
  );
}

