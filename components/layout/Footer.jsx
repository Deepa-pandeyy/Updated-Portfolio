"use client";

import { Heart } from "lucide-react";

import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer
      className="
      relative
      overflow-hidden
      border-t
      border-yellow-500/10
      py-12
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        inset-0
        -z-10
        bg-gradient-to-t
        from-yellow-500/5
        via-transparent
        to-transparent
        "
      />

      <Container>

        <div
          className="
          flex
          flex-col
          items-center
          justify-between
          gap-10
          text-center
          lg:flex-row
          lg:text-left
          "
        >

          {/* Left */}

          <div>

            <h2
              className="
              text-3xl
              font-black
              "
            >
              Deepa
              <span className="gold-text">.</span>
            </h2>

            <p
              className="
              mt-3
              max-w-sm
              text-gray-400
              "
            >
              Building modern, fast and beautiful web experiences with React,
              Next.js and the MERN Stack.
            </p>

          </div>

          {/* Center */}

          <SocialLinks />

          {/* Right */}

          <div
            className="
            flex
            flex-col
            items-center
            gap-3
            lg:items-end
            "
          >

            <p
              className="
              flex
              items-center
              gap-2
              text-gray-400
              "
            >
              Made with

              <Heart
                size={18}
                fill="currentColor"
                className="
                text-red-500
                animate-pulse
                "
              />

              by Deepa Pandey

            </p>

            <p
              className="
              text-sm
              text-gray-500
              "
            >
              © 2026 All Rights Reserved
            </p>

          </div>

        </div>

      </Container>

    </footer>
  );
}