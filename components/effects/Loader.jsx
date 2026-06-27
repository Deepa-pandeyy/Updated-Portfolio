"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>

        {loading && (

          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
            fixed
            inset-0
            z-[9999]
            bg-black
            flex
            items-center
            justify-center
            "
          >

            <motion.h1
              initial={{
                scale: .8,
                opacity: .5,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{
                repeat: Infinity,
                repeatType: "reverse",
                duration: 1,
              }}
              className="text-6xl font-bold gold-text"
            >
              Deepa.
            </motion.h1>

          </motion.div>

        )}

      </AnimatePresence>

      {!loading && children}
    </>
  );
}