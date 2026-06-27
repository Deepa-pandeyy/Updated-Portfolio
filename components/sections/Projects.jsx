"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";

import projects from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>

        <SectionTitle
          badge="Projects"
          title="Featured Projects"
          subtitle="Some of my best work built with modern technologies."
        />

        <div
          className="
          mt-16
          grid
          grid-cols-1
          gap-8
          lg:grid-cols-2
          xl:gap-10
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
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
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
}
