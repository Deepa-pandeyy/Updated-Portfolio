"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 bg-[#080808]" />

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.04]
        bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)]
        bg-[size:60px_60px]
        "
      />

      {/* Blob 1 */}

      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        -top-40
        -left-32
        w-[500px]
        h-[500px]
        rounded-full
        bg-yellow-500/10
        blur-[160px]
        "
      />

      {/* Blob 2 */}

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 120, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        bottom-0
        right-0
        w-[600px]
        h-[600px]
        rounded-full
        bg-amber-400/10
        blur-[180px]
        "
      />

      {/* Blob 3 */}

      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        top-1/2
        left-1/2
        w-[700px]
        h-[700px]
        rounded-full
        border
        border-yellow-500/5
        -translate-x-1/2
        -translate-y-1/2
        "
      />

      {/* Small Particle */}

      <motion.div
        animate={{
          y: [0, -30, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
        absolute
        top-32
        left-1/4
        w-3
        h-3
        rounded-full
        bg-yellow-500
        shadow-[0_0_20px_rgba(234,179,8,.8)]
        "
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-32
        right-1/4
        w-2
        h-2
        rounded-full
        bg-yellow-400
        shadow-[0_0_20px_rgba(234,179,8,.8)]
        "
      />

    </div>
  );
}