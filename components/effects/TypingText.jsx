"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
  return (
    <div className="h-12 flex items-center">

      <TypeAnimation
        sequence={[
          "Full Stack Developer",
          2000,

          "React.js Developer",
          2000,

          "Next.js Developer",
          2000,

          "MERN Stack Developer",
          2000,

          "Frontend Developer",
          2000,

          "Backend Developer",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        cursor={true}
        className="
          text-xl
          md:text-2xl
          lg:text-3xl
          font-semibold
          text-yellow-500
          tracking-wide
        "
      />

    </div>
  );
}