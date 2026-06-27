"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import SectionTitle from "@/components/ui/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>

        <SectionTitle
          badge="About Me"
          title="Building Modern Web Experiences"
          subtitle="Passionate about creating scalable, responsive and user-friendly web applications."
        />

        <div
          className="
          mt-16
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
          lg:gap-16
          items-stretch
          "
        >

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <Card className="h-full">

              <h3 className="text-3xl font-bold gold-text mb-6">

                Who Am I?

              </h3>

              <p className="text-gray-400 leading-8">

                I'm Deepa Pandey, an aspiring Full Stack Developer
                passionate about building modern web applications using
                React.js, Next.js, Node.js, Express.js and MongoDB.

              </p>

              <p className="text-gray-400 leading-8 mt-6">

                I enjoy solving problems, learning modern technologies,
                and creating beautiful, responsive and high-performance
                applications with excellent user experiences.

              </p>

              <div className="grid grid-cols-3 gap-4 mt-10">

                <div className="text-center">

                  <h4 className="text-3xl font-bold text-yellow-500">

                    5+

                  </h4>

                  <p className="text-gray-400 text-sm mt-2">

                    Projects

                  </p>

                </div>

                <div className="text-center">

                  <h4 className="text-3xl font-bold text-yellow-500">

                    10+

                  </h4>

                  <p className="text-gray-400 text-sm mt-2">

                    Technologies

                  </p>

                </div>

                <div className="text-center">

                  <h4 className="text-3xl font-bold text-yellow-500">

                    100%

                  </h4>

                  <p className="text-gray-400 text-sm mt-2">

                    Dedication

                  </p>

                </div>

              </div>

            </Card>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <Card className="h-full">

              <h3 className="text-3xl font-bold gold-text mb-8">

                Quick Information

              </h3>

              <div className="space-y-6">

                <InfoRow
                  label="Name"
                  value="Deepa Pandey"
                />

                <InfoRow
                  label="Education"
                  value="BCA"
                />

                <InfoRow
                  label="Location"
                  value="Noida"
                />

                <InfoRow
                  label="Role"
                  value="Full Stack Developer"
                />

                <div className="flex items-center justify-between">

                  <span className="text-gray-400">

                    Status

                  </span>

                  <Badge>

                    Available for Internship

                  </Badge>

                </div>

              </div>

            </Card>

          </motion.div>

        </div>

      </Container>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div
      className="
      flex
      items-center
      justify-between
      border-b
      border-white/10
      pb-4
      "
    >

      <span className="text-gray-400">

        {label}

      </span>

      <span className="font-medium">

        {value}

      </span>

    </div>
  );
}