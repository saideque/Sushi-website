"use client";

import { motion } from "framer-motion";
import { fade, fadeUp } from "@/lib/utils/motionPresets";

export function FadeIn({ children, delay = 0, y = false, className, ...rest }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={y ? fadeUp : fade}
      transition={{ delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export default FadeIn;
