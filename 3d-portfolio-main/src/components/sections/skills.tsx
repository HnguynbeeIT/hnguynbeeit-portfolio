"use client";
import Link from "next/link";
import React from "react";
import { BoxReveal } from "../reveal-animations";
import { cn } from "@/lib/utils";
import { SKILL_GROUPS } from "@/data/constants";
import { useLanguage } from "@/contexts/language";

const SkillsSection = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      className="relative z-10 pointer-events-none w-full pb-24"
    >
      {/* Interactive 3D Keyboard Stage — pointer-events-none lets hover/click reach the 3D canvas cleanly */}
      <div id="skills-stage" className="relative w-full min-h-[115dvh]">
        <div className="top-[74px] sticky pt-2 pointer-events-none">
          <Link
            href={"#skills"}
            className="pointer-events-auto inline-block w-full"
          >
            <BoxReveal width="100%">
              <h2
                className={cn(
                  "font-display font-black tracking-[-0.035em] leading-[1.08] bg-clip-text text-4xl text-center text-transparent md:text-7xl",
                  "bg-gradient-to-b from-black/95 to-black/60",
                  "dark:bg-gradient-to-b dark:from-white dark:to-white/45"
                )}
              >
                {lang === "vi" ? "KỸ NĂNG" : "SKILLS"}
              </h2>
            </BoxReveal>
          </Link>
        </div>
      </div>

      {/* Categorized Tech Stack & Creative Skills */}
      <div
        id="skills-cards"
        className="relative z-10 pointer-events-auto max-w-7xl mx-auto px-4 md:px-8 pt-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl p-6 flex flex-col gap-4 shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              <div>
                <h3 className="font-display font-extrabold tracking-[-0.02em] leading-[1.15] text-lg md:text-xl text-slate-900 dark:text-white">
                  {group.title[lang]}
                </h3>
                <p className="mt-1.5 font-sans text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {group.subtitle[lang]}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items[lang].map((item) => (
                  <span
                    key={item}
                    className="font-sans text-xs font-bold px-3 py-1.5 rounded-full border border-border bg-secondary/85 text-slate-900 dark:text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
