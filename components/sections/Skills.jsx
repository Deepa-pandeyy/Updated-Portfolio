"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  GitBranch,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillCard from "@/components/ui/SkillCard";

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    level: 90,
    tech: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend",
    level: 80,
    tech: ["Node.js", "Express.js", "REST API"],
  },
  {
    icon: Database,
    title: "Database",
    level: 80,
    tech: ["MongoDB", "MySQL"],
  },
  {
    icon: GitBranch,
    title: "Tools",
    level: 85,
    tech: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    icon: Globe,
    title: "Deployment",
    level: 75,
    tech: ["Vercel", "Netlify"],
  },
  {
    icon: Smartphone,
    title: "Responsive UI",
    level: 90,
    tech: ["Flexbox", "CSS Grid", "Framer Motion"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>
        <SectionTitle
          badge="Skills"
          title="Technical Skills"
          subtitle="Technologies, tools and frameworks I use to build fast, scalable and modern web applications."
        />

        <div
          className="
          mt-16
          grid
          grid-cols-1
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
          items-stretch
          "
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{
                opacity: 0,
                y: 40,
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
                delay: index * 0.1,
              }}
              className="h-full"
            >
              <SkillCard skill={skill} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
