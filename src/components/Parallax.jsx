import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// Decorative layer that drifts slower/faster than the page while scrolling.
export const ParallaxLayer = ({ speed = 0.3, className = "", children }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-120 * speed, 120 * speed]);
  return <motion.div ref={ref} style={reduce ? undefined : { y }} className={className} aria-hidden="true">{children}</motion.div>;
};
