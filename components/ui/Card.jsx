"use client";

import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: .3,
      }}
      className={`
      glass
      rounded-3xl
      p-8
      border
      border-white/10
      hover:border-yellow-500/40
      transition-all
      duration-300
      hover:shadow-[0_0_40px_rgba(212,175,55,.08)]
      ${className}
      `}
    >
      {children}
    </motion.div>
  );
}