import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function DeviceShowcase({ children }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0.15, 0.55, 0.85], [12, 6, 2]);
  const rotateY = useTransform(scrollYProgress, [0.15, 0.55, 0.85], [-8, -4, -1]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -20]);
  const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.94, 1]);
  const rimOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0.35, 1]);

  return (
    <div ref={ref} className="device-showcase">
      <motion.div className="device-showcase__rim" aria-hidden style={reduced ? undefined : { opacity: rimOpacity }} />
      <div className="device-showcase__perspective">
        <motion.div
          className="device-showcase__frame"
          style={
            reduced
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  y,
                  scale,
                  transformPerspective: 1400,
                }
          }
        >
          <div className="device-showcase__bezel">
            <div className="device-showcase__camera" aria-hidden />
            <div className="device-showcase__screen glass-animated glass-animated--light">
              <span className="glass-animated__sheen glass-animated__sheen--light" aria-hidden />
              {children}
            </div>
          </div>
          <div className="device-showcase__chin" aria-hidden />
          <div className="device-showcase__stand" aria-hidden />
        </motion.div>
      </div>
    </div>
  );
}
