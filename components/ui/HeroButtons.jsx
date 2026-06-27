"use client";

import { Download, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import siteConfig from "@/config/SiteConfig";

export default function HeroButtons() {
  return (
    <div
  className="
  flex
  flex-wrap
  items-center
  gap-4
  "
>

      {/* View Projects */}

      <a href="#projects">

       <Button
  className="
  px-7
  py-3
  "
>

          <span className="flex items-center gap-2">

            View Projects

            <ArrowRight size={18} />

          </span>

        </Button>

      </a>

      {/* Resume */}

      <a
        href={siteConfig.resume}
        download
      >

       <Button
  variant="secondary"
  className="
  px-7
  py-3
  "
>
          <span className="flex items-center gap-2">

            <Download size={18} />

            Download Resume

          </span>

        </Button>

      </a>

    </div>
  );
}