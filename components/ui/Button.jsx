"use client";

import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-yellow-500 text-black hover:bg-yellow-400 hover:shadow-[0_0_35px_rgba(212,175,55,.45)]",

    secondary:
      "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black",

    ghost:
      "text-white hover:text-yellow-500",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}