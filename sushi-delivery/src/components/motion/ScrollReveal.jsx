"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/utils/motionPresets";

export function ScrollReveal({
  children,
  className,
  delay = 0,
  amount = 0.25,
  staggerChildren,
  ...rest
}) {
  const variants = staggerChildren ? stagger(staggerChildren) : fadeUp;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className, ...rest }) {
  return (
    <motion.div variants={fadeUp} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
