"use client";

import { motion } from "framer-motion";

export default function SectionTitle({
  badge,
  title,
  subtitle,
  center = true,
  className = "",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className={`${center ? "text-center" : ""} mb-20 ${className}`}
    >
      {badge && (
        <span
          className="
          inline-block
          mb-5
          rounded-full
          border
          border-yellow-500/20
          bg-yellow-500/10
          px-5
          py-2
          text-sm
          font-semibold
          uppercase
          tracking-[4px]
          text-yellow-500
          "
        >
          {badge}
        </span>
      )}

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p
          className="
          mx-auto
          mt-6
          max-w-3xl
          leading-8
          text-gray-400
          "
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}