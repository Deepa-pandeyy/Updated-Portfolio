"use client";

import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import siteConfig from "@/config/SiteConfig";

export default function SocialLinks() {
  const socialLinks = [
    {
      icon: FaGithub,
      href: siteConfig.github,
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      href: siteConfig.linkedin,
      label: "LinkedIn",
    },
    {
      icon: FaInstagram,
      href: siteConfig.instagram,
      label: "Instagram",
    },
    {
      icon: MdEmail,
      href: `mailto:${siteConfig.email}`,
      label: "Email",
    },
  ];

  return (
    <div
      className="
      flex
      flex-wrap
      items-center
      justify-center
      gap-4
      "
    >
      {socialLinks.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? "_self" : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          aria-label={label}
          title={label}
          className="
          group
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          glass
          border
          border-yellow-500/20
          transition-all
          duration-300
          hover:-translate-y-2
          hover:scale-110
          hover:border-yellow-500
          hover:shadow-[0_0_30px_rgba(234,179,8,.35)]
          "
        >
          <Icon
            size={20}
            className="
            text-white
            transition-all
            duration-300
            group-hover:text-yellow-500
            group-hover:rotate-12
            "
          />
        </a>
      ))}
    </div>
  );
}