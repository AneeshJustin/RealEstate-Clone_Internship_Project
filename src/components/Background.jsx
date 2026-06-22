import { useEffect, useMemo, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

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
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sx = useSpring(pointerX, { stiffness: 40, damping: 20, mass: 0.7 });
  const sy = useSpring(pointerY, { stiffness: 40, damping: 20, mass: 0.7 });

  const scrollYShift = useTransform(scrollY, [0, 1400], [0, 160]);
  const scrollXShift = useTransform(scrollY, [0, 1400], [0, -50]);
  const rimOpacity = useTransform(scrollY, [0, 500], [0.8, 1]);

  useEffect(() => {
    if (reduced) return;

    const onMove = (e) => {
      pointerX.set((e.clientX / window.innerWidth - 0.5) * 18);
      pointerY.set((e.clientY / window.innerHeight - 0.5) * 18);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, pointerX, pointerY]);

  const rimTransform = useMotionTemplate`translate3d(${scrollXShift}px, ${scrollYShift}px, 0)`;
  const goldTransform = useMotionTemplate`translate3d(calc(${sx}px + ${scrollXShift}px), calc(${sy}px + ${scrollYShift}px), 0)`;

  const variant = useMemo(
    () => ({
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.8 } },
    }),
    []
  );

  return (
    <div className="site-bg" aria-hidden="true">
      <div className="site-bg__base" />
      <div className="site-bg__marble" />
      <motion.div
        {...variant}
        className="site-bg__rim-glow"
        style={reduced ? undefined : { transform: rimTransform, opacity: rimOpacity }}
      />
      <motion.div
        {...variant}
        className="site-bg__orb site-bg__orb--gold"
        style={reduced ? undefined : { transform: goldTransform }}
      />
      <div className="site-bg__curtain" />
      <div className="site-bg__noise" />
    </div>
  );
}
