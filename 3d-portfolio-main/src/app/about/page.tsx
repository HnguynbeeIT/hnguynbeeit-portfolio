"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaCamera,
  FaEnvelope,
  FaFacebook,
  FaGit,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaLinux,
  FaMusic,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiCplusplus,
  SiElectron,
  SiExpress,
  SiJavascript,
  SiNetlify,
  SiPostgresql,
  SiSupabase,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { ArrowUpRight, Globe } from "lucide-react";

// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

import { config } from "@/data/config";
import { HNG_ECOSYSTEM, SKILL_GROUPS } from "@/data/constants";
import { useLanguage } from "@/contexts/language";

const TOOLS = [
  { name: "Next.js", icon: <RiNextjsFill size={46} color="#ffffff" /> },
  { name: "React", icon: <FaReact size={46} color="#61dafb" /> },
  { name: "TypeScript", icon: <SiTypescript size={46} color="#007acc" /> },
  { name: "JavaScript", icon: <SiJavascript size={46} color="#f0db4f" /> },
  { name: "Node.js", icon: <FaNodeJs size={46} color="#6cc24a" /> },
  { name: "Express", icon: <SiExpress size={46} color="#ffffff" /> },
  { name: "Electron", icon: <SiElectron size={46} color="#47848f" /> },
  { name: "Supabase", icon: <SiSupabase size={46} color="#3ecf8e" /> },
  { name: "Neon PostgreSQL", icon: <SiPostgresql size={46} color="#336791" /> },
  { name: "Tailwind CSS", icon: <RiTailwindCssFill size={46} color="#06b6d4" /> },
  { name: "Python", icon: <FaPython size={46} color="#3776ab" /> },
  { name: "C / C++", icon: <SiCplusplus size={46} color="#00599c" /> },
  { name: "Linux", icon: <FaLinux size={46} color="#ffffff" /> },
  { name: "Vercel", icon: <SiVercel size={46} color="#ffffff" /> },
  { name: "Netlify", icon: <SiNetlify size={46} color="#00c7b7" /> },
  { name: "Git", icon: <FaGit size={46} color="#f05032" /> },
  { name: "GitHub", icon: <FaGithub size={46} color="#ffffff" /> },
  { name: "Audio & Studio", icon: <FaMusic size={42} color="#f97316" /> },
];

function Page() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    setToolsLoaded(true);
  }, []);

  const contactLinks = [
    {
      name: lang === "vi" ? "Cá nhân / Công việc" : "Personal / Work",
      content: config.email,
      href: `mailto:${config.email}`,
      icon: <FaEnvelope size={20} />,
    },
    {
      name: lang === "vi" ? "Studio / Truyền thông" : "Studio / Media",
      content: config.studioEmail,
      href: `mailto:${config.studioEmail}`,
      icon: <FaCamera size={20} />,
    },
    {
      name: "GitHub",
      href: config.social.github,
      content: `@${config.githubUsername}`,
      icon: <FaGithub size={20} />,
    },
    {
      name: "Instagram",
      href: config.social.instagram,
      content: config.handle,
      icon: <FaInstagram size={20} />,
    },
    {
      name: "Facebook",
      href: config.social.facebook,
      content: "/hnguynbee.hng2006",
      icon: <FaFacebook size={20} />,
    },
    {
      name: "LinkedIn",
      href: config.social.linkedin,
      content: "/in/hnguynbeeit",
      icon: <FaLinkedin size={20} />,
    },
    {
      name: lang === "vi" ? "Cổng HNG" : "HNG Portal",
      href: config.social.hngPortal,
      content: "Hyper Next Generation",
      icon: <Globe size={20} />,
    },
  ];

  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[160px] text-zinc-300 pt-24 pb-20">
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="w-full lg:w-[320px] shrink-0">
          <div className="p-6 lg:p-8 rounded-2xl border border-zinc-700 bg-zinc-950/90 backdrop-blur-xl">
            <div className="flex flex-row lg:flex-col items-center gap-4">
              <div className="flex justify-center items-center lg:w-full lg:aspect-square bg-zinc-900 rounded-xl p-3 lg:p-5 lg:mb-2 overflow-hidden border border-zinc-800">
                <Image
                  className="rounded-full w-[96px] h-[96px] md:w-[140px] md:h-[140px] lg:w-[200px] lg:h-[200px] aspect-square object-cover object-center bg-zinc-900 ring-1 ring-zinc-700"
                  alt={config.fullNameVi}
                  src="/assets/hnguyn.jpg"
                  width={240}
                  height={240}
                  priority
                />
              </div>
              <div className="flex flex-col gap-2 lg:items-center">
                <p className="font-display font-black tracking-[-0.025em] text-left lg:text-center text-xl text-white">
                  {config.fullNameVi}
                </p>
                <p className="font-mono font-semibold text-xs tracking-[0.04em] text-zinc-400">
                  {config.stageName} • {config.handle}
                </p>
                <div className="font-sans font-bold text-xs bg-zinc-800 border border-zinc-700 w-fit px-3 py-1 rounded-full text-white">
                  Founder &amp; Leader — HNG
                </div>
              </div>
            </div>
            <hr className="my-6 border-zinc-800" />
            <ul className="flex flex-col gap-2.5">
              {contactLinks.map((link) => (
                <li key={link.name}>
                  <a
                    className="flex items-center px-3 gap-3 w-full py-2.5 border-zinc-800 bg-zinc-900/80 hover:border-zinc-500 border rounded-md transition-colors"
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <div className="w-6 shrink-0 flex justify-center text-zinc-200">
                      {link.icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="text-xs font-bold text-white">
                        {link.name}
                      </div>
                      <div className="font-mono text-xs text-zinc-400 truncate">
                        {link.content}
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="p-6 md:p-10 border rounded-2xl border-zinc-700 bg-zinc-950/90 backdrop-blur-xl space-y-8">
            <div>
              <h1 className="font-display font-black text-3xl mb-4 text-white">
                {lang === "vi" ? "Giới thiệu" : "About Me"}
              </h1>
              <p className="mb-4 font-sans text-sm md:text-base leading-relaxed text-zinc-300">
                {lang === "vi" ? (
                  <>
                    Tôi là <strong>{config.fullNameVi}</strong> (nghệ danh{" "}
                    <strong>{config.stageName}</strong>, handle{" "}
                    <span className="font-mono font-semibold text-white">
                      {config.handle}
                    </span>
                    ), <strong>Nhà sáng lập &amp; Lãnh đạo</strong> của{" "}
                    <strong>Hyper Next Generation (HNG)</strong>. Tôi hoạt động
                    song song trong phát triển phần mềm &amp; web, Kỹ thuật Điện
                    tử - Viễn thông tại{" "}
                    <strong>Học viện Hàng không Việt Nam</strong>, sản xuất âm
                    nhạc Hip-hop/Rap độc lập, chỉ đạo sáng tạo và nhiếp ảnh.
                  </>
                ) : (
                  <>
                    I&apos;m <strong>{config.fullNameVi}</strong> (stage name{" "}
                    <strong>{config.stageName}</strong>, handle{" "}
                    <span className="font-mono font-semibold text-white">
                      {config.handle}
                    </span>
                    ), <strong>Founder &amp; Leader</strong> of{" "}
                    <strong>Hyper Next Generation (HNG)</strong>. I work across
                    software &amp; web engineering, Electronics &amp;
                    Telecommunications Engineering at{" "}
                    <strong>Vietnam Aviation Academy</strong>, independent
                    Hip-hop/Rap music production, and creative photography &amp;
                    videography.
                  </>
                )}
              </p>
              <p className="font-sans text-sm md:text-base leading-relaxed text-zinc-400">
                {lang === "vi" ? (
                  <>
                    Trọng tâm của tôi là xây dựng các sản phẩm công nghệ đồng bộ
                    dưới <strong>HNT — HnBee Technologies</strong> đồng thời dẫn
                    dắt nghệ thuật hình ảnh và phát hành âm nhạc độc lập dưới{" "}
                    <strong>HNM</strong> (<strong>HnBeeStudio</strong> &amp;{" "}
                    <strong>HnBeeRecordings</strong>).
                  </>
                ) : (
                  <>
                    My focus is building cohesive technology products under{" "}
                    <strong>HNT — HnBee Technologies</strong> while directing
                    visual storytelling and independent music releases under{" "}
                    <strong>HNM</strong> (<strong>HnBeeStudio</strong> &amp;{" "}
                    <strong>HnBeeRecordings</strong>).
                  </>
                )}
              </p>
            </div>

            <div>
              <h2 className="font-display font-black text-2xl mb-4 text-white">
                {lang === "vi"
                  ? "Hệ sinh thái Hyper Next Generation (HNG)"
                  : "Hyper Next Generation (HNG) Ecosystem"}
              </h2>
              <div className="space-y-4 font-sans">
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-extrabold text-white">
                      {HNG_ECOSYSTEM.parent.name}
                    </h3>
                    <Link
                      href={HNG_ECOSYSTEM.parent.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      Portal <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-xs md:text-sm text-zinc-400 mt-1.5">
                    {HNG_ECOSYSTEM.parent.description[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-extrabold text-white">
                        {HNG_ECOSYSTEM.divisions.hnt.name}
                      </h3>
                      <Link
                        href={config.social.hntHub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-zinc-300 hover:text-white underline underline-offset-4"
                      >
                        Hub <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {HNG_ECOSYSTEM.divisions.hnt.description[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-2">
                    <h3 className="font-display text-base font-extrabold text-white">
                      {HNG_ECOSYSTEM.divisions.hnm.name[lang]}
                    </h3>
                    {HNG_ECOSYSTEM.divisions.hnm.subBrands.map((brand) => (
                      <p
                        key={brand.name}
                        className="text-xs text-zinc-400 leading-relaxed"
                      >
                        <strong>
                          {brand.name} ({brand.founded[lang]}):
                        </strong>{" "}
                        {brand.description[lang]}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display font-black text-2xl mb-4 text-white">
                {lang === "vi"
                  ? "Kỹ năng Công nghệ & Sáng tạo"
                  : "Tech Stack & Creative Skills"}
              </h2>
              <div className="grid grid-cols-1 gap-4 mb-6">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
                  >
                    <h3 className="font-display text-sm font-extrabold text-white mb-2">
                      {group.title[lang]}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items[lang].map((item) => (
                        <span
                          key={item}
                          className="font-sans text-xs font-semibold px-2.5 py-1 rounded-full border border-zinc-700 bg-zinc-800/90 text-zinc-100"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-2">
                {!toolsLoaded ? (
                  <p className="h-[80px]"></p>
                ) : (
                  <Splide
                    options={{
                      type: "loop",
                      interval: 2000,
                      autoplay: true,
                      pagination: false,
                      speed: 2000,
                      perPage: 5,
                      perMove: 1,
                      rewind: true,
                      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                      arrows: false,
                      breakpoints: {
                        640: { perPage: 3 },
                      },
                    }}
                    aria-label="Core tools and technologies"
                  >
                    {TOOLS.map((tool) => (
                      <SplideSlide key={tool.name}>
                        <div
                          title={tool.name}
                          className="w-fit mx-auto p-3 border border-zinc-800 bg-zinc-900/70 rounded-md"
                        >
                          {tool.icon}
                        </div>
                      </SplideSlide>
                    ))}
                  </Splide>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;
