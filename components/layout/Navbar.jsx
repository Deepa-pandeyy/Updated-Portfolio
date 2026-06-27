"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/effects/ThemeToggle";
import siteConfig from "@/config/SiteConfig";

const navLinks = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Certificates", href: "#certificates" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(link.href);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
      fixed
      top-0
      left-0
      w-full
      z-50
      transition-all
      duration-500
      ${
        scrolled
          ? "bg-black/60 backdrop-blur-2xl border-b border-yellow-500/10"
          : "bg-transparent"
      }
      `}
    >
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}

          <Link href="/" className="text-3xl font-bold">
            Deepa
            <span className="gold-text">.</span>
          </Link>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className={`relative transition-colors duration-300 ${
                    active === item.href
                      ? "text-yellow-500"
                      : "hover:text-yellow-500"
                  }`}
                >
                  {item.title}

                  {active === item.href && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute left-0 -bottom-2 w-full bg-yellow-500"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right */}

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />

            <Button>
              <span className="flex items-center gap-2">
                <Download size={18} />
                Resume
              </span>
            </Button>
          </div>

          {/* Mobile */}

          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            className="
              lg:hidden
              bg-black/95
              backdrop-blur-2xl
              border-t
              border-yellow-500/10
            "
          >
            <nav className="container-custom py-8">
              <ul className="flex flex-col gap-6">
                {navLinks.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        text-lg
                        font-medium
                        transition-colors
                        hover:text-yellow-500
                      "
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between mt-10">
                <ThemeToggle />

                <a href={siteConfig.resume} download>
                  <a href={siteConfig.resume} download>
                   <Button
  size="sm"
  className="
  whitespace-nowrap
  px-5
  py-2
  "
>
                      <span className="flex items-center gap-2">
                        <Download size={18} />
                        Resume
                      </span>
                    </Button>
                  </a>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
