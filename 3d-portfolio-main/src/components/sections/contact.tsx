"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

const ContactSection = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="relative z-10 min-h-screen max-w-7xl mx-auto px-4 pb-20"
    >
      <Link href={"#contact"}>
        <h2
          className={cn(
            "font-display font-black tracking-[-0.035em] leading-[1.08] bg-clip-text text-4xl text-center text-transparent md:text-7xl pt-16",
            "bg-gradient-to-b from-black/95 to-black/60",
            "dark:bg-gradient-to-b dark:from-white dark:to-white/45"
          )}
        >
          {lang === "vi" ? (
            <>
              HỢP TÁC <br />
              CÙNG NHAU
            </>
          ) : (
            <>
              LET&apos;S WORK <br />
              TOGETHER
            </>
          )}
        </h2>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 relative z-10">
        <Card className="w-full border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl rounded-2xl mt-10 md:mt-16 shadow-xl">
          <CardHeader>
            <CardTitle className="font-display font-black tracking-[-0.025em] leading-[1.15] text-3xl md:text-4xl text-slate-900 dark:text-white">
              {lang === "vi" ? "Biểu mẫu Liên hệ" : "Contact Form"}
            </CardTitle>
            <CardDescription className="font-sans space-y-1.5 pt-1 text-zinc-600 dark:text-zinc-400">
              <span className="block">
                {lang === "vi" ? "Cá nhân / Công việc: " : "Personal & Work: "}
                <a
                  href={`mailto:${config.email}`}
                  className="font-mono font-bold text-slate-900 dark:text-white underline underline-offset-4 hover:opacity-80 transition-opacity"
                >
                  {config.email}
                </a>
              </span>
              <span className="block">
                {lang === "vi"
                  ? "Studio / Truyền thông (HnBeeStudio / HNM): "
                  : "Studio & Media (HnBeeStudio / HNM): "}
                <a
                  href={`mailto:${config.studioEmail}`}
                  className="font-mono font-bold text-slate-900 dark:text-white underline underline-offset-4 hover:opacity-80 transition-opacity"
                >
                  {config.studioEmail}
                </a>
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
export default ContactSection;
