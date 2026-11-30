import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { ArrowUpRight, Globe } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiFacebook, SiGithub, SiInstagram, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { lang } = useLanguage();

  return (
    <section
      id="hero"
      className={cn("relative z-10 w-full min-h-screen pointer-events-none")}
    >
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:min-h-[calc(100dvh-4rem)] z-10 pointer-events-auto",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "px-6 pt-28 pb-20 sm:pb-24 md:px-14 lg:px-20 xl:px-28"
          )}
        >
          {!isLoading && (
            <>
              <div className="max-w-xl text-center md:text-left">
                <BlurIn delay={0.5}>
                  <p
                    className={cn(
                      "md:self-start mt-2 font-display font-bold text-base text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-lg whitespace-nowrap"
                    )}
                  >
                    {lang === "vi" ? "Xin chào, tôi là" : "Hi, I am"}
                  </p>
                </BlurIn>
                <BlurIn delay={0.8}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "mt-1 font-display font-black tracking-[-0.035em] text-4xl sm:text-5xl lg:text-[3.5rem] text-slate-900 dark:text-white text-center md:text-left",
                          "cursor-default leading-[1.08]"
                        )}
                      >
                        <span className="block sm:whitespace-nowrap">
                          Nguyễn Ngọc
                        </span>
                        <span className="block sm:whitespace-nowrap">
                          Hà Nguyên
                        </span>
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      {lang === "vi"
                        ? "Có điều bất ngờ đang chờ bạn trong DevTools"
                        : "There's something waiting for you in devtools"}
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={1.0}>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/95 backdrop-blur-md px-3.5 py-1 font-mono text-xs font-semibold tracking-[0.04em] text-zinc-700 dark:text-zinc-300">
                    <span className="font-bold text-zinc-900 dark:text-white">
                      {config.stageName}
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span>{config.handle}</span>
                  </div>
                </BlurIn>
                <BlurIn delay={1.15}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-display font-extrabold tracking-[-0.02em] leading-snug text-base sm:text-lg text-slate-900 dark:text-white",
                      "cursor-default"
                    )}
                  >
                    {lang === "vi"
                      ? "Nhà sáng lập & Lãnh đạo — Hyper Next Generation (HNG)"
                      : "Founder & Leader — Hyper Next Generation (HNG)"}
                  </p>
                  <p className="mt-2 font-sans text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-lg">
                    {lang === "vi" ? (
                      <>
                        <strong>Lập trình viên Phần mềm &amp; Web</strong> · Kỹ
                        sư Điện tử - Viễn thông (
                        <strong>Học viện Hàng không Việt Nam</strong>) · Nhà
                        sản xuất âm nhạc, Rapper, Ca sĩ &amp; Nhạc sĩ Hip-hop/Rap
                        độc lập · Giám đốc Sáng tạo &amp; Nhiếp ảnh gia
                      </>
                    ) : (
                      <>
                        <strong>Software &amp; Web Developer</strong> ·
                        Electronics &amp; Telecommunications Engineer (
                        <strong>Vietnam Aviation Academy</strong>) ·
                        Independent Hip-hop/Rap Producer, Rapper, Singer &amp;
                        Composer · Creative Director &amp; Photographer
                      </>
                    )}
                  </p>
                </BlurIn>
              </div>
              <div className="mt-7 flex flex-col gap-3 w-full max-w-sm sm:max-w-md">
                <Link
                  href={config.social.hngPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <BoxReveal delay={1.5} width="100%">
                    <Button className="flex items-center justify-center gap-2 w-full font-display font-bold">
                      <Globe size={18} />
                      <span>
                        {lang === "vi"
                          ? "Cổng Hệ sinh thái HNG"
                          : "HNG Ecosystem Portal"}
                      </span>
                      <ArrowUpRight size={16} />
                    </Button>
                  </BoxReveal>
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-2.5">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link
                        href={"#contact"}
                        className="flex-1 sm:flex-initial"
                      >
                        <Button
                          variant={"outline"}
                          className="w-full px-5 font-display font-bold"
                        >
                          {lang === "vi" ? "Liên hệ" : "Contact Me"}
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>
                        {lang === "vi"
                          ? "Cùng xây dựng & sáng tạo ngay"
                          : "Let's build or create together"}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                  <Link
                    href={config.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiGithub size={19} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiLinkedin size={19} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === "vi"
                        ? "Instagram (@_hnguynbee.hng_)"
                        : "Instagram (@_hnguynbee.hng_)"
                    }
                    title="Instagram (@_hnguynbee.hng_)"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiInstagram size={19} />
                    </Button>
                  </Link>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link
                        href={config.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          lang === "vi"
                            ? "Facebook chính thức (hnguynbee.hng2006)"
                            : "Official Facebook (hnguynbee.hng2006)"
                        }
                      >
                        <Button variant={"outline"} size="icon">
                          <SiFacebook size={19} />
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>
                        {lang === "vi"
                          ? "Facebook chính thức — hnguynbee.hng2006"
                          : "Official Facebook — hnguynbee.hng2006"}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="hidden md:block col-span-1 pointer-events-none" />
      </div>
      <div className="pointer-events-auto absolute bottom-8 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </section>
  );
};

export default HeroSection;
