"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 600,
    damping: 35,
  });

  const y = useSpring(mouseY, {
    stiffness: 600,
    damping: 35,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
      setVisible(true);
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseleave", leave);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Main Cursor */}

      <motion.div
        style={{
          x,
          y,
          opacity: visible ? 1 : 0,
        }}
        className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[9999]
        h-6
        w-6
        rounded-full
        border
        border-yellow-500
        bg-yellow-500/10
        backdrop-blur-sm
        shadow-[0_0_25px_rgba(234,179,8,.5)]
        "
      />

      {/* Glow */}

      <motion.div
        style={{
          x,
          y,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
        }}
        className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[9998]
        h-20
        w-20
        -translate-x-7
        -translate-y-7
        rounded-full
        bg-yellow-500/10
        blur-3xl
        "
      />
    </>
  );
}