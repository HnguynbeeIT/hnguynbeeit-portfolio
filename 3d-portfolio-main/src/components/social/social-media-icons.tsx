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

const BUTTONS = [
  {
    name: "HNG Portal",
    href: config.social.hngPortal,
    icon: <Globe size={22} />,
  },
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={22} />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={22} />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram size={22} />,
  },
  {
    name: "Facebook",
    href: config.social.facebook,
    icon: <SiFacebook size={22} />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10 flex items-center">
      {show &&
        BUTTONS.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={button.name}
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
