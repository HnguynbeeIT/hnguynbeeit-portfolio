"use client";
import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Camera,
  Cpu,
  Disc3,
  GraduationCap,
} from "lucide-react";
import { BoxReveal } from "../reveal-animations";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { config } from "@/data/config";
import { HNG_ECOSYSTEM } from "@/data/constants";
import { useLanguage } from "@/contexts/language";

const AboutSection = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="about"
      className="relative z-10 min-h-screen max-w-7xl mx-auto px-4 md:px-8 py-24 flex flex-col justify-center"
    >
      <div className="mb-12">
        <Link href={"#about"}>
          <BoxReveal width="100%">
            <h2
              className={cn(
                "font-display font-black tracking-[-0.035em] leading-[1.08] bg-clip-text text-4xl text-center text-transparent md:text-7xl",
                "bg-gradient-to-b from-black/95 to-black/60",
                "dark:bg-gradient-to-b dark:from-white dark:to-white/45"
              )}
            >
              {lang === "vi" ? "GIỚI THIỆU & HNG" : "ABOUT & HNG"}
            </h2>
          </BoxReveal>
        </Link>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm md:text-base text-center text-zinc-600 dark:text-zinc-400">
          <strong>
            {config.fullNameVi} ({config.stageName})
          </strong>{" "}
          {lang === "vi"
            ? "— kết nối kỹ thuật phần mềm, điện tử - viễn thông, sản xuất âm nhạc độc lập và nghệ thuật hình ảnh trong một hệ sinh thái duy nhất."
            : "— bridging software engineering, electronics & telecommunications, independent music production, and visual storytelling under one ecosystem."}
        </p>
      </div>

      {/* Founder Overview Card */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl p-6 md:p-8 mb-6 shadow-xl transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.04em] text-zinc-500 dark:text-zinc-400">
              <span className="rounded-full border border-border px-3 py-1 bg-secondary text-foreground dark:text-white font-bold uppercase">
                {lang === "vi" ? "Founder & Leader" : "Founder & Leader"}
              </span>
              <span className="text-zinc-700 dark:text-slate-300 font-semibold">
                {config.handle}
              </span>
              <span>•</span>
              <span>GitHub: {config.githubUsername}</span>
            </div>
            <h3 className="font-display font-black tracking-[-0.03em] leading-[1.12] text-2xl md:text-3xl text-slate-900 dark:text-white">
              {config.fullNameVi}{" "}
              <span className="font-extrabold text-zinc-500 dark:text-zinc-400">
                / {config.stageName}
              </span>
            </h3>
            <p className="font-sans text-sm md:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
              {lang === "vi" ? (
                <>
                  <strong>Nhà sáng lập &amp; Lãnh đạo</strong> tại{" "}
                  <strong>Hyper Next Generation (HNG)</strong> |{" "}
                  <strong>Software &amp; Web Developer</strong> | Kỹ sư Điện tử
                  - Viễn thông (<strong>Học viện Hàng không Việt Nam</strong>) |
                  Producer, Rapper, Ca sĩ &amp; Nhạc sĩ Hip-hop/Rap độc lập |
                  Creative Director &amp; Nhiếp ảnh gia.
                </>
              ) : (
                <>
                  <strong>Founder &amp; Leader</strong> at{" "}
                  <strong>Hyper Next Generation (HNG)</strong> |{" "}
                  <strong>Software &amp; Web Developer</strong> | Electronics
                  &amp; Telecommunications Engineer (
                  <strong>Vietnam Aviation Academy</strong>) | Independent
                  Hip-hop/Rap Producer, Rapper, Singer &amp; Composer | Creative
                  Director &amp; Photographer.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 font-sans text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 bg-secondary/70">
                <GraduationCap className="w-3.5 h-3.5" />
                {lang === "vi"
                  ? "Học viện Hàng không Việt Nam (VAA)"
                  : "Vietnam Aviation Academy (VAA)"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 bg-secondary/70">
                <Cpu className="w-3.5 h-3.5" />
                HNT — HnBee Technologies
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 bg-secondary/70">
                <Camera className="w-3.5 h-3.5" />
                HnBeeStudio (2022)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 bg-secondary/70">
                <Disc3 className="w-3.5 h-3.5" />
                HnBeeRecordings (Guyn)
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={HNG_ECOSYSTEM.parent.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="gap-1.5 font-display font-bold">
                {lang === "vi" ? "Cổng HNG" : "HNG Portal"}
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="sm"
                className="font-display font-bold"
              >
                {lang === "vi" ? "Hồ sơ chi tiết" : "Full Profile"}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* HNG Ecosystem Hierarchy */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl p-6 md:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-border">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl border border-border bg-secondary">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono font-bold text-xs uppercase tracking-[0.04em] text-zinc-500 dark:text-zinc-400">
                {HNG_ECOSYSTEM.parent.role[lang]}
              </p>
              <h3 className="font-display font-black tracking-[-0.025em] leading-[1.15] text-xl md:text-2xl text-slate-900 dark:text-white">
                {HNG_ECOSYSTEM.parent.name}
              </h3>
              <p className="font-sans text-xs md:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
                {HNG_ECOSYSTEM.parent.description[lang]}
              </p>
            </div>
          </div>
          <Link
            href={HNG_ECOSYSTEM.parent.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 font-mono font-bold text-xs"
            >
              Portal
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* HNT - HnBee Technologies */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/90 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                  {HNG_ECOSYSTEM.divisions.hnt.badge[lang]}
                </span>
                <span className="font-mono font-bold text-xs text-zinc-500">
                  HNT
                </span>
              </div>
              <h4 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                {HNG_ECOSYSTEM.divisions.hnt.name}
              </h4>
              <p className="font-sans text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {HNG_ECOSYSTEM.divisions.hnt.description[lang]}
              </p>
              <ul className="space-y-1.5 font-sans text-xs font-medium text-zinc-700 dark:text-zinc-300 pt-1">
                {HNG_ECOSYSTEM.divisions.hnt.highlights[lang].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Link
                href={HNG_ECOSYSTEM.divisions.hnt.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="secondary"
                  size="sm"
                  className="gap-1.5 w-full sm:w-auto font-display font-bold"
                >
                  {HNG_ECOSYSTEM.divisions.hnt.cta[lang]}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* HNM - Media & Creative */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/90 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                  {HNG_ECOSYSTEM.divisions.hnm.badge[lang]}
                </span>
                <span className="font-mono font-bold text-xs text-zinc-500">
                  HNM
                </span>
              </div>
              <h4 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                {HNG_ECOSYSTEM.divisions.hnm.name[lang]}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {HNG_ECOSYSTEM.divisions.hnm.subBrands.map((brand) => (
                  <div
                    key={brand.name}
                    className="rounded-lg border border-border/80 bg-background/90 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-slate-900 dark:text-white">
                        {brand.name}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                        {brand.founded[lang]}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {brand.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-sans text-xs text-zinc-500 dark:text-zinc-400">
              <span>
                {lang === "vi"
                  ? "Liên hệ Studio & Truyền thông:"
                  : "Studio & Media inquiries:"}
              </span>
              <a
                href={`mailto:${config.studioEmail}`}
                className="font-mono font-bold text-slate-900 dark:text-white hover:underline"
              >
                {config.studioEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
