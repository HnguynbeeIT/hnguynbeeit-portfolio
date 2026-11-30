"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import projects from "@/data/projects";
import { useLanguage } from "@/contexts/language";

function Page() {
  const { lang } = useLanguage();

  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[120px] text-zinc-300 min-h-screen pb-24">
      <div className="mt-[100px] mb-[48px] space-y-2">
        <h1 className="font-display font-black text-4xl text-white">
          {lang === "vi" ? "Dự án HNG & HNT" : "HNG & HNT Projects"}
        </h1>
        <p className="font-sans text-sm text-zinc-400">
          {lang === "vi"
            ? "Các sản phẩm và nền tảng công nghệ đang hoạt động thuộc HNT — HnBee Technologies & Hyper Next Generation (HNG)."
            : "Live software products and platforms engineered under HNT — HnBee Technologies & Hyper Next Generation (HNG)."}
        </p>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <li
            className="flex flex-col justify-between border rounded-xl border-zinc-800 bg-zinc-950/90 backdrop-blur-xl overflow-hidden hover:border-zinc-500 transition-colors"
            key={project.id}
          >
            <div>
              <div className="relative w-full aspect-[3/2] bg-zinc-950 overflow-hidden">
                <Image
                  src={project.src}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  width={600}
                  height={400}
                />
              </div>
              <div className="p-5 text-zinc-300 space-y-2">
                <span className="inline-block font-mono font-bold text-[11px] px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-100">
                  {project.category[lang]}
                </span>
                <h2 className="font-display font-extrabold text-xl text-white">
                  {project.title}
                </h2>
                <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                  {project.shortDescription[lang]}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 pt-2 flex items-center gap-4">
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-bold text-xs text-white hover:underline underline-offset-4"
              >
                {project.liveLabel
                  ? project.liveLabel[lang]
                  : lang === "vi"
                  ? "Truy cập trực tiếp"
                  : "Visit Live"}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              {project.github && project.live !== project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-xs text-zinc-400 hover:text-white hover:underline underline-offset-4"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Page;
