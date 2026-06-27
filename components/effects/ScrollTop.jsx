"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollTop() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      setShow(window.scrollY > 500);

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
      fixed
      bottom-8
      right-8
      w-14
      h-14
      rounded-full
      bg-yellow-500
      text-black
      flex
      items-center
      justify-center
      shadow-lg
      hover:scale-110
      transition
      z-50
      "
    >

      <ChevronUp />

    </button>
  );
}