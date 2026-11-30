"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiLinkedin,
} from "react-icons/si";
import { Globe } from "lucide-react";
import { config } from "@/data/config";
import Link from "next/link";
import { useLanguage } from "@/contexts/language";

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  const { lang } = useLanguage();

  const buttons = [
    {
      name: "HNG Portal",
      label: lang === "vi" ? "Cổng Hệ sinh thái HNG" : "HNG Ecosystem Portal",
      href: config.social.hngPortal,
      icon: <Globe size={22} />,
    },
    {
      name: "GitHub",
      label: lang === "vi" ? "GitHub (@HnguynbeeIT)" : "GitHub (@HnguynbeeIT)",
      href: config.social.github,
      icon: <SiGithub size={22} />,
    },
    {
      name: "LinkedIn",
      label: lang === "vi" ? "LinkedIn (hnguynbeeit)" : "LinkedIn (hnguynbeeit)",
      href: config.social.linkedin,
      icon: <SiLinkedin size={22} />,
    },
    {
      name: "Instagram",
      label:
        lang === "vi"
          ? "Instagram (@_hnguynbee.hng_)"
          : "Instagram (@_hnguynbee.hng_)",
      href: config.social.instagram,
      icon: <SiInstagram size={22} />,
    },
    {
      name: "Facebook",
      label:
        lang === "vi"
          ? "Facebook chính thức (hnguynbee.hng2006)"
          : "Official Facebook (hnguynbee.hng2006)",
      href: config.social.facebook,
      icon: <SiFacebook size={22} />,
    },
  ];

  return (
    <div ref={ref} className="z-10 flex items-center">
      {show &&
        buttons.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={button.label}
            title={button.label}
          >
            <Button variant={"ghost"} size="icon">
              {button.icon}
            </Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
