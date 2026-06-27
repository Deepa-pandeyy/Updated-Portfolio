"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Button from "./Button";

export default function ProjectCard({ project }) {
  return (
    <motion.article
      whileHover={{
        y: -8,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
      }}
      className="
      group
      glass
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-3xl
      border
      border-yellow-500/10
      transition-all
      duration-300
      hover:border-yellow-500/40
      hover:shadow-[0_0_35px_rgba(212,175,55,.12)]
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        <Image
          src={project.image}
          alt={project.title}
          width={700}
          height={450}
          className="
          h-64
          w-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
          "
        />

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/60
          via-transparent
          to-transparent
          "
        />

      </div>

      {/* Content */}

      <div
        className="
        flex
        flex-1
        flex-col
        p-8
        "
      >
        <h3
          className="
          mb-4
          text-2xl
          lg:text-3xl
          font-bold
          "
        >
          {project.title}
        </h3>

        <p
          className="
          mb-6
          flex-1
          leading-8
          text-gray-400
          "
        >
          {project.description}
        </p>

        {/* Tech */}

        <div
          className="
          mb-8
          flex
          flex-wrap
          gap-2
          "
        >
          {project.tech.map((item) => (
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
              text-yellow-400
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}

        <div
          className="
          flex
          flex-wrap
          gap-4
          "
        >
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <Button
              variant="secondary"
              className="px-5"
            >
              <span className="flex items-center gap-2">

                <FaGithub size={18} />

                GitHub

              </span>
            </Button>
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            <Button
              className="px-5"
            >
              <span className="flex items-center gap-2">

                <ExternalLink size={18} />

                Live Demo

              </span>
            </Button>
          </a>
        </div>

      </div>
    </motion.article>
  );
}