"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-[#080808]
      relative
      overflow-hidden
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        w-[600px]
        h-[600px]
        rounded-full
        bg-yellow-500/10
        blur-[180px]
        "
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
        relative
        z-10
        text-center
        px-6
        "
      >
        <h1
          className="
          text-8xl
          md:text-[180px]
          font-black
          gold-text
          "
        >
          404
        </h1>

        <h2
          className="
          text-3xl
          md:text-5xl
          font-bold
          mt-4
          "
        >
          Page Not Found
        </h2>

        <p
          className="
          text-gray-400
          max-w-lg
          mx-auto
          mt-6
          leading-8
          "
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="
          inline-flex
          items-center
          gap-2
          mt-10
          px-8
          py-4
          rounded-full
          bg-yellow-500
          text-black
          font-semibold
          hover:scale-105
          transition-all
          duration-300
          "
        >
          <ArrowLeft size={18} />
          Back Home
        </Link>
      </motion.div>
    </main>
  );
}
