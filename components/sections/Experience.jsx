"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import TimelineCard from "@/components/ui/TimelineCard";

import experiences from "@/data/experiences";

export default function Experience() {
  return (
    <section
      id="experience"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>

        <SectionTitle
          badge="Experience"
          title="Education & Experience"
          subtitle="My learning journey and professional growth."
        />

        <div
          className="
          relative
          mx-auto
          mt-16
          max-w-6xl
          "
        >

          {/* Timeline */}

          <div
            className="
            absolute
            left-5
            top-0
            h-full
            w-[2px]
            bg-gradient-to-b
            from-yellow-500
            via-yellow-500/40
            to-transparent
            md:left-1/2
            md:-translate-x-1/2
            "
          />

          {experiences.map((item, index) => (
            <motion.div
              key={item.id}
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
                delay: index * 0.1,
              }}
            >
              <TimelineCard
                item={item}
                index={index}
              />
            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}