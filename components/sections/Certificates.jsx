"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import CertificateCard from "@/components/ui/CertificateCard";

import certificates from "@/data/certificates";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>

        <SectionTitle
          badge="Certificates"
          title="Certifications"
          subtitle="Courses and certifications that strengthened my development skills."
        />

        <div
          className="
          mt-16
          grid
          grid-cols-1
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
          "
        >
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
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
              <CertificateCard
                certificate={certificate}
              />
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
}