"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div
      className="
      fixed
      inset-0
      z-[9999]
      flex
      flex-col
      items-center
      justify-center
      overflow-hidden
      bg-[#080808]
      "
    >
      {/* Background Glow */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        h-[500px]
        w-[500px]
        rounded-full
        bg-yellow-500/10
        blur-[180px]
        "
      />

      {/* Rotating Ring */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        h-[320px]
        w-[320px]
        rounded-full
        border
        border-yellow-500/10
        "
      />

      {/* Logo */}

      <motion.h1
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
        relative
        z-10
        text-6xl
        font-black
        gold-text
        md:text-8xl
        "
      >
        Deepa.
      </motion.h1>

      {/* Loading Text */}

      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
        mt-6
        text-sm
        uppercase
        tracking-[5px]
        text-gray-400
        "
      >
        Loading Portfolio...
      </motion.p>

      {/* Progress Bar */}

      <div
        className="
        mt-10
        h-1.5
        w-48
        overflow-hidden
        rounded-full
        bg-white/10
        "
      >
        <motion.div
          initial={{
            x: "-100%",
          }}
          animate={{
            x: "100%",
          }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          h-full
          w-1/2
          rounded-full
          bg-gradient-to-r
          from-yellow-500
          to-amber-300
          "
        />
      </div>
    </div>
  );
}
