"use client";
import React from "react";
import ContactForm from "@/components/ContactForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

function Page() {
  const { lang } = useLanguage();

  return (
    <section className="min-h-screen pt-24 pb-20 px-4">
      <div className="mx-auto max-w-screen-md">
        <h1 className="font-display font-black mb-8 text-4xl tracking-tight text-center text-zinc-900 dark:text-white">
          {lang === "vi" ? "Liên hệ" : "Contact Me"}
        </h1>
        <Card className="border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl rounded-2xl">
          <CardHeader>
            <CardTitle className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
              {config.fullNameVi} ({config.stageName})
            </CardTitle>
            <CardDescription className="font-sans space-y-1.5 pt-1 text-zinc-600 dark:text-zinc-400">
              <span className="block">
                {lang === "vi" ? "Cá nhân / Công việc: " : "Personal & Work: "}
                <a
                  href={`mailto:${config.email}`}
                  className="font-mono font-bold text-slate-900 dark:text-white underline underline-offset-4"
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
                  className="font-mono font-bold text-slate-900 dark:text-white underline underline-offset-4"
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
}

export default Page;
