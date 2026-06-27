"use client";

import { Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function TimelineCard({
  item,
  index,
}) {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`
      relative
      mb-14
      flex
      w-full
      ${
        isLeft
          ? "md:justify-start"
          : "md:justify-end"
      }
      `}
    >
      {/* Timeline Dot */}

      <div
        className="
        absolute
        left-5
        top-10
        z-20
        h-5
        w-5
        -translate-x-1/2
        rounded-full
        border-4
        border-black
        bg-yellow-500
        shadow-[0_0_25px_rgba(234,179,8,.8)]
        md:left-1/2
        "
      />

      {/* Card */}

      <motion.div
        whileHover={{
          y: -8,
          scale: 1.01,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
        }}
        className="
        glass
        ml-12
        w-full
        rounded-3xl
        border
        border-yellow-500/20
        p-8
        transition-all
        duration-300
        hover:border-yellow-500/40
        hover:shadow-[0_0_35px_rgba(212,175,55,.12)]
        md:ml-0
        md:w-[45%]
        "
      >

        {/* Date */}

        <div
          className="
          mb-5
          flex
          items-center
          gap-3
          text-sm
          font-medium
          text-yellow-500
          "
        >
          <Calendar size={18} />

          <span>{item.duration}</span>

        </div>

        {/* Title */}

        <h3
          className="
          mb-2
          text-2xl
          font-bold
          "
        >
          {item.title}
        </h3>

        {/* Company */}

        <h4
          className="
          mb-5
          text-lg
          font-semibold
          text-yellow-500
          "
        >
          {item.company}
        </h4>

        {/* Description */}

        <p
          className="
          leading-8
          text-gray-400
          "
        >
          {item.description}
        </p>

      </motion.div>
    </div>
  );
}