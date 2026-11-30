"use client";
import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();

  return (
    <footer className="relative z-20 flex w-full shrink-0 flex-col items-center gap-2 border-t border-border bg-background/90 backdrop-blur-md px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <p className="text-xs font-sans text-gray-500 dark:text-gray-400 text-center sm:text-left">
        © {year}{" "}
        <strong className="font-bold text-foreground">
          {lang === "vi" ? config.fullNameVi : config.author} ({config.stageName}
          )
        </strong>{" "}
        — Hyper Next Generation (HNG).{" "}
        {lang === "vi" ? "Bảo lưu mọi quyền." : "All rights reserved."}
      </p>
      <SocialMediaButtons />
      <nav className="flex flex-wrap justify-center gap-2 sm:gap-4 z-10">
        {footer.map((link, index) => {
          const { title, href, external } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              key={`l_${index}`}
            >
              <Button variant={"link"} className="px-2 font-display font-bold">
                {title[lang]}
              </Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
