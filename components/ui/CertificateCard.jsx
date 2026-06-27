"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

import Button from "./Button";

export default function CertificateCard({
  certificate,
}) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      className="
      group
      glass
      rounded-3xl
      overflow-hidden
      border
      border-yellow-500/10
      hover:border-yellow-500/40
      transition-all
      duration-500
      "
    >

      <Image
        src={certificate.image}
        alt={certificate.title}
        width={600}
        height={400}
        className="
        w-full
        h-52
        object-cover
        transition-transform
        duration-700
        group-hover:scale-105
        "
      />

      <div className="p-6">

        <div className="flex items-center gap-2 text-yellow-500 mb-4">

          <Award size={18} />

          Certificate

        </div>

        <h3 className="text-2xl font-bold mb-3">

          {certificate.title}

        </h3>

        <p className="text-gray-400 mb-6">

          {certificate.issuer}

        </p>

        <a
          href={certificate.link}
          target="_blank"
          rel="noreferrer"
        >

          <Button>

            <span className="flex items-center gap-2">

              <ExternalLink size={18} />

              View Certificate

            </span>

          </Button>

        </a>

      </div>

    </motion.div>
  );
}