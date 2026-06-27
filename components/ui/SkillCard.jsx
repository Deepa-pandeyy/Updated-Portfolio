"use client";

import { motion } from "framer-motion";

export default function SkillCard({ skill }) {
  const Icon = skill.icon;

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 20,
      }}
      className="
      group
      relative
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-3xl
      glass
      border
      border-yellow-500/10
      p-8
      hover:border-yellow-500/40
      hover:shadow-[0_0_35px_rgba(212,175,55,.12)]
      transition-all
      duration-500
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        -right-20
        -top-20
        h-44
        w-44
        rounded-full
        bg-yellow-500/10
        blur-3xl
        transition-all
        duration-500
        group-hover:bg-yellow-500/20
        "
      />

      {/* Icon */}

      <div
        className="
        relative
        mb-8
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-2xl
        border
        border-yellow-500/20
        bg-yellow-500/10
        transition-transform
        duration-300
        group-hover:rotate-6
        group-hover:scale-110
        "
      >
        <Icon
          size={30}
          className="text-yellow-500"
        />
      </div>

      {/* Title */}

      <h3
        className="
        mb-6
        text-2xl
        font-bold
        "
      >
        {skill.title}
      </h3>

      {/* Progress */}

      <div className="mb-8">

        <div className="mb-3 flex items-center justify-between">

          <span className="text-sm text-gray-400">

            Proficiency

          </span>

          <span className="font-semibold text-yellow-500">

            {skill.level}%

          </span>

        </div>

        <div
          className="
          h-3
          w-full
          overflow-hidden
          rounded-full
          bg-white/10
          "
        >
          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: `${skill.level}%`,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
            }}
            className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-yellow-500
            via-amber-400
            to-yellow-300
            "
          />
        </div>

      </div>

      {/* Technologies */}

      <div
        className="
        mt-auto
        flex
        flex-wrap
        gap-3
        "
      >
        {skill.tech.map((item) => (
          <span
            key={item}
            className="
            whitespace-nowrap
            rounded-full
            border
            border-yellow-500/20
            bg-yellow-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-yellow-400
            transition-colors
            duration-300
            group-hover:border-yellow-500/40
            "
          >
            {item}
          </span>
        ))}
      </div>

    </motion.div>
  );
}