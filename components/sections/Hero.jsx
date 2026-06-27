"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import HeroButtons from "@/components/ui/HeroButtons";
import SocialLinks from "@/components/ui/SocialLinks";
import TypingText from "@/components/effects/TypingText";

export default function Hero() {
  return (
    <section
      id="home"
      className="
  relative
  isolate
  overflow-hidden
  flex
  items-center
  min-h-screen
  pt-32
  pb-20
  lg:pt-36
  lg:pb-24
  "
    >
      {/* ========================= */}
      {/* Aurora Background */}
      {/* ========================= */}

      <div
        className="
  grid
  grid-cols-1
  lg:grid-cols-2
  items-center
  gap-20
  lg:gap-24
  "
      >
        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          absolute
          -top-32
          -left-24
          w-[500px]
          h-[500px]
          rounded-full
          bg-yellow-500/10
          blur-[170px]
          "
        />

        <motion.div
          animate={{
            x: [0, -120, 0],
            y: [0, 120, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          absolute
          bottom-0
          right-0
          w-[600px]
          h-[600px]
          rounded-full
          bg-amber-400/10
          blur-[180px]
          "
        />

        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
          absolute
          left-1/2
          top-1/2
          w-[700px]
          h-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-yellow-500/5
          "
        />
      </div>

      {/* ========================= */}
      {/* Grid */}
      {/* ========================= */}

      <div
        className="
        absolute
        inset-0
        -z-20
        bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)]
        bg-[size:60px_60px]
        "
      />

      {/* ========================= */}
      {/* Mouse Glow */}
      {/* ========================= */}

      <div
        className="
        pointer-events-none
        absolute
        left-1/2
        top-1/2
        -z-10
        h-[600px]
        w-[600px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-yellow-500/5
        blur-[150px]
        "
      />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* ================================= */}
          {/* LEFT */}
          {/* ================================= */}

          <motion.div
            className="relative z-10"
            initial={{
              opacity: 0,
              x: -80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
            }}
          >
            <motion.span
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="
              inline-flex
              items-center
              rounded-full
              border
              border-yellow-500/20
              bg-yellow-500/10
              px-5
              py-2
              text-sm
              tracking-[3px]
              uppercase
              text-yellow-500
              "
            >
              Full Stack Developer
            </motion.span>

            <motion.h1
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
              }}
              className="
mt-8
text-5xl
sm:text-6xl
xl:text-7xl
font-black
leading-[1.1]
tracking-tight
"
            >
              Hi,
              <br />
              I&apos;m
              <span className="gold-text"> Deepa Pandey</span>
            </motion.h1>

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.5,
              }}
              className="mt-8"
            >
              <TypingText />
            </motion.div>

            <motion.p
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.7,
              }}
              className="
              mt-8
              max-w-2xl
              text-lg md:text-xl
              leading-9
              text-gray-400
              "
            >
              Passionate Full Stack Developer who enjoys building premium web
              applications with React, Next.js, Node.js and MongoDB. I love
              creating beautiful user experiences, scalable backend systems and
              modern UI.
            </motion.p>

            <div className="mt-10 flex flex-col gap-6">
              <HeroButtons />

              <SocialLinks />
            </div>
          </motion.div>

          {/* ================================= */}
          {/* RIGHT */}
          {/* ================================= */}
          {/* Profile Image */}

          <div
            className="
  relative
  flex
  h-full
  w-full
  items-center
  justify-center
  "
          >
            {/* Animated Glow */}

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
    absolute
    h-[360px]
    w-[360px]
    rounded-full
    bg-yellow-500/20
    blur-[90px]
    "
            />

            {/* Rotating Ring */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
    absolute
    h-[360px]
    w-[360px]
    rounded-full
    border
    border-yellow-500/20
    "
            />

            {/* Profile */}

            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
    relative
    h-[300px]
    w-[300px]
    md:h-[360px]
    md:w-[360px]
    rounded-full
    overflow-hidden
    border-[6px]
    border-yellow-500/30
    shadow-[0_0_45px_rgba(212,175,55,.35)]
    "
            >
              <Image
                src="/images/Deepa.png.jpeg"
                alt="Deepa Pandey"
                fill
                priority
                className="
      object-cover
      object-top
      transition-transform
      duration-500
      hover:scale-105
      "
              />
            </motion.div>

            {/* Experience Badge */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8,
              }}
              className="
    absolute
    -bottom-4
    right-0
    glass
    rounded-2xl
    px-5
    py-3
    border
    border-yellow-500/20
    "
            >
              <p className="text-2xl font-bold text-yellow-500">5+</p>

              <p className="text-xs text-gray-300">Projects</p>
            </motion.div>

            {/* Tech Badge */}

            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 1,
              }}
              className="
    absolute
    top-8
    -left-4
    glass
    rounded-2xl
    px-5
    py-3
    border
    border-yellow-500/20
    "
            >
              <p className="text-sm font-semibold text-yellow-500">
                MERN Stack
              </p>

              <p className="text-xs text-gray-400">Developer</p>
            </motion.div>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
            }}
            className="mt-10 flex justify-center lg:mt-0"
          >
            <div className="relative mx-auto flex min-h-[460px] w-full max-w-[520px] items-center justify-center sm:min-h-[520px] lg:min-h-[580px]">
              {/* Background Ring */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[360px] w-[360px] rounded-full border border-yellow-500/10 sm:h-[430px] sm:w-[430px] lg:h-[470px] lg:w-[470px]"
              />

              {/* Glow */}

              <div className="absolute h-[320px] w-[320px] rounded-full bg-yellow-500/10 blur-[90px] sm:h-[390px] sm:w-[390px]" />

              {/* Profile Card */}

              <motion.div
                whileHover={{
                  rotateY: 10,
                  rotateX: -8,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                }}
                className="relative z-10 w-full max-w-[320px] rounded-[32px] border border-yellow-500/20 bg-black/20 p-4 shadow-2xl shadow-yellow-500/10 sm:max-w-[380px] sm:rounded-[40px] sm:p-5"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src="/images/profile/profile.jpg"
                  alt="Deepa Pandey"
                  width={420}
                  height={420}
                  priority
                  className="h-auto w-full rounded-[24px] object-cover sm:rounded-[32px]"
                />
              </motion.div>

              {/* Project Counter */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: -50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 0.9,
                }}
                className="absolute left-0 top-4 z-20 rounded-2xl border border-yellow-500/20 bg-black/40 px-4 py-3 backdrop-blur-xl sm:top-8 sm:px-5 sm:py-4"
              >
                <h3 className="text-3xl font-bold text-yellow-500 sm:text-4xl">
                  5+
                </h3>

                <p className="text-sm text-gray-400 sm:text-base">Projects</p>
              </motion.div>

              {/* Tech Stack */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 1,
                }}
                className="
absolute
bottom-8
right-2
z-20
flex
flex-col
items-center
gap-1
rounded-2xl
border
border-yellow-500/20
bg-black/50
p-4
backdrop-blur-xl
"
              >
                <h3 className="text-2xl font-bold text-yellow-500 sm:text-3xl">
                  MERN
                </h3>

                <p className="text-sm text-gray-400 whitespace-nowrap">Stack</p>
              </motion.div>

              {/* Floating React */}

              <motion.div
                animate={{
                  y: [0, -18, 0],
                  rotate: [0, 8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute -right-2 top-2 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/20 bg-black/40 text-2xl backdrop-blur-xl sm:-right-4 sm:top-6 sm:h-16 sm:w-16"
              >
                ⚛️
              </motion.div>

              {/* Floating Next */}

              <motion.div
                animate={{
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="absolute -left-2 bottom-12 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/20 bg-black/40 text-2xl backdrop-blur-xl sm:-left-4 sm:bottom-14 sm:h-16 sm:w-16"
              >
                ▲
              </motion.div>

              {/* Floating Node */}

              <motion.div
                animate={{
                  x: [0, 10, 0],
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                }}
                className="absolute top-1/2 -right-3 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/20 bg-black/40 text-3xl backdrop-blur-xl sm:-right-6 sm:h-16 sm:w-16"
              >
                🟢
              </motion.div>

              {/* Floating Mongo */}

              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="absolute left-4 -top-2 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/20 bg-black/40 text-3xl backdrop-blur-xl sm:left-8 sm:-top-4 sm:h-16 sm:w-16"
              >
                🍃
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>

      <motion.div
        animate={{
          opacity: [0.3, 1, 0.3],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
        absolute
        top-20
        left-20
        w-2
        h-2
        rounded-full
        bg-yellow-500
        "
      />

      <motion.div
        animate={{
          opacity: [0.2, 1, 0.2],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-24
        right-24
        w-3
        h-3
        rounded-full
        bg-yellow-500
        "
      />

      <motion.div
        animate={{
          opacity: [0.2, 1, 0.2],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
        absolute
        top-1/3
        left-1/4
        w-2
        h-2
        rounded-full
        bg-amber-300
        "
      />

      <motion.div
        animate={{
          opacity: [0.2, 1, 0.2],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        right-1/4
        top-1/4
        w-2
        h-2
        rounded-full
        bg-yellow-400
        "
      />

      {/* Scroll Indicator */}

      <motion.a
        href="#about"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
        }}
        className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        flex
        flex-col
        items-center
        gap-3
        "
      >
        <span
          className="
          uppercase
          tracking-[4px]
          text-xs
          text-yellow-500
          "
        >
          Scroll
        </span>

        <div
          className="
          w-7
          h-12
          rounded-full
          border
          border-yellow-500
          flex
          justify-center
          "
        >
          <motion.div
            animate={{
              y: [4, 20, 4],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
            }}
            className="
            w-2
            h-2
            rounded-full
            bg-yellow-500
            mt-2
            "
          />
        </div>
      </motion.a>
    </section>
  );
}
