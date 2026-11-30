"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

function Page() {
  const { lang } = useLanguage();

  return (
    <div className="container mx-auto min-h-screen px-4 text-zinc-300 flex flex-col justify-center items-center text-center gap-6">
      <p className="font-mono font-bold text-xs uppercase tracking-[0.06em] text-zinc-400">
        Hyper Next Generation (HNG)
      </p>
      <h1 className="font-display font-black text-3xl md:text-5xl text-white">
        {lang === "vi"
          ? "Cập nhật & Phát hành Hệ sinh thái"
          : "Ecosystem Updates & Releases"}
      </h1>
      <p className="max-w-xl font-sans text-sm md:text-base text-zinc-400">
        {lang === "vi"
          ? "Theo dõi các bản phát hành công nghệ mới nhất từ HNT — HnBee Technologies và các dự án sáng tạo từ HNM (HnBeeStudio & HnBeeRecordings) trực tiếp trên các cổng thông tin chính thức."
          : "Follow the latest engineering releases from HNT — HnBee Technologies and creative updates from HNM (HnBeeStudio & HnBeeRecordings) directly on our portals."}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href={config.social.hngPortal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-4 py-2.5 text-sm font-display font-bold text-white hover:border-zinc-500 transition-colors"
        >
          {lang === "vi" ? "Cổng chính thức HNG" : "HNG Official Portal"}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <Link
          href={config.social.hntHub}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-4 py-2.5 text-sm font-display font-bold text-white hover:border-zinc-500 transition-colors"
        >
          HNT Ecosystem Hub
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <Link
          href={config.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-4 py-2.5 text-sm font-display font-bold text-white hover:border-zinc-500 transition-colors"
        >
          GitHub (@{config.githubUsername})
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default Page;
