import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import type { Lang } from "@/contexts/language";
import type { LocalizedText } from "@/data/constants";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiElectron,
  SiExpress,
  SiGithub,
  SiJavascript,
  SiNetlify,
  SiPostgresql,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const BASE_PATH = "/assets/projects-screenshots";

export const ProjectsLinks = ({
  live,
  repo,
  liveLabel,
  repoLabel,
}: {
  live: string;
  repo?: string;
  liveLabel: string;
  repoLabel: string;
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-4 mb-6">
      <Link
        className="font-mono flex gap-2"
        rel="noopener noreferrer"
        target="_blank"
        href={live}
      >
        <Button variant={"default"} size={"sm"} className="font-bold">
          {liveLabel}
          <ArrowUpRight className="ml-2 w-4 h-4" />
        </Button>
      </Link>
      {repo && repo !== live && (
        <Link
          className="font-mono flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"} className="font-bold">
            {repoLabel}
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  electron: {
    title: "Electron",
    bg: "black",
    fg: "white",
    icon: <SiElectron />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  shadcn: {
    title: "shadcn/ui",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  postgres: {
    title: "Neon PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  vercel: {
    title: "Vercel",
    bg: "black",
    fg: "white",
    icon: <SiVercel />,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify />,
  },
  github: {
    title: "GitHub",
    bg: "black",
    fg: "white",
    icon: <SiGithub />,
  },
};

export type Project = {
  id: string;
  category: LocalizedText;
  title: string;
  shortDescription: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  highlights: Record<Lang, string[]>;
  liveLabel?: LocalizedText;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  github?: string;
  live: string;
};

export const ProjectDetailContent = ({
  project,
  lang,
}: {
  project: Project;
  lang: Lang;
}) => {
  const defaultLiveLabel =
    lang === "vi" ? "Truy cập Website" : "Visit Website";
  const repoLabel = lang === "vi" ? "Mã nguồn GitHub" : "GitHub Repository";
  const highlightsTitle = lang === "vi" ? "Điểm nổi bật" : "Key Highlights";

  return (
    <div>
      <TypographyP className="font-display font-extrabold text-xl md:text-2xl text-center text-slate-900 dark:text-white">
        {project.headline[lang]}
      </TypographyP>
      <TypographyP className="font-sans text-sm md:text-base mt-4 text-zinc-600 dark:text-slate-300 leading-relaxed">
        {project.summary[lang]}
      </TypographyP>
      <ProjectsLinks
        live={project.live}
        repo={project.github}
        liveLabel={project.liveLabel ? project.liveLabel[lang] : defaultLiveLabel}
        repoLabel={repoLabel}
      />
      <div className="my-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <Image
          src={project.src}
          alt={project.title}
          width={1200}
          height={800}
          className="w-full h-auto object-cover"
        />
      </div>
      <TypographyH3 className="font-display font-extrabold my-4 mt-8 text-slate-900 dark:text-white">
        {highlightsTitle}
      </TypographyH3>
      <ul className="list-disc pl-6 space-y-2 font-sans text-sm text-zinc-600 dark:text-slate-300">
        {project.highlights[lang].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const projects: Project[] = [
  {
    id: "hng-portal",
    category: {
      vi: "Cổng Hệ sinh thái",
      en: "Ecosystem Portal",
    },
    title: "Hyper Next Generation (HNG) Portal",
    shortDescription: {
      vi: "Cổng thông tin chính thức của hệ sinh thái Hyper Next Generation (HNG), kết nối HNT - HnBee Technologies và HNM (HnBeeStudio & HnBeeRecordings).",
      en: "Official gateway to the Hyper Next Generation (HNG) ecosystem, uniting HNT - HnBee Technologies and HNM (HnBeeStudio & HnBeeRecordings).",
    },
    headline: {
      vi: "Cổng Thông Tin Chính Thức Hệ Sinh Thái Hyper Next Generation (HNG)",
      en: "Official Portal of the Hyper Next Generation (HNG) Ecosystem",
    },
    summary: {
      vi: "Trụ sở số chính thức của Hyper Next Generation (HNG), trình bày tầm nhìn, định danh lãnh đạo và cấu trúc hai mảng chiến lược gồm HNT — HnBee Technologies và HNM (quản lý HnBeeStudio và HnBeeRecordings).",
      en: "The flagship digital headquarters for Hyper Next Generation (HNG), presenting the group's mission, leadership, and dual-division structure spanning HNT — HnBee Technologies and HNM (managing HnBeeStudio and HnBeeRecordings).",
    },
    highlights: {
      vi: [
        "Nhận diện thương hiệu thống nhất kết nối sản phẩm công nghệ, chỉ đạo sáng tạo, nhiếp ảnh và phát hành âm nhạc độc lập.",
        "Điểm điều hướng trực tiếp tới các nền tảng công nghệ HNT và khối sáng tạo HNM.",
        "Kiến trúc web dark-first tốc độ cao, tối ưu đa thiết bị, triển khai trên Vercel.",
      ],
      en: [
        "Unified brand identity connecting technology products, creative direction, photography, and independent music releases.",
        "Direct navigation hub to HNT technology platforms and HNM creative divisions.",
        "Fast, responsive dark-first web architecture deployed on Vercel.",
      ],
    },
    src: `${BASE_PATH}/hng-portal.svg`,
    screenshots: ["hng-portal.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [PROJECT_SKILLS.vercel, PROJECT_SKILLS.github],
    },
    live: "https://hng-hypernextgenerationgroup.vercel.app/",
  },
  {
    id: "hnt-ecosystem-hub",
    category: {
      vi: "Trung tâm Công nghệ",
      en: "Tech Hub",
    },
    title: "HNT Ecosystem Hub",
    shortDescription: {
      vi: "Trung tâm điều phối và kết nối toàn bộ ứng dụng công nghệ đang hoạt động của HNT - HnBee Technologies.",
      en: "Central command center coordinating and linking all live software applications and developer tools under HNT - HnBee Technologies.",
    },
    headline: {
      vi: "Trung Tâm Điều Phối Sản Phẩm HNT — HnBee Technologies",
      en: "Central Command Center for HNT — HnBee Technologies",
    },
    summary: {
      vi: "HNT Ecosystem Hub đóng vai trò bảng điều khiển và bệ phóng tập trung cho toàn bộ phần mềm thuộc HnBee Technologies — giúp người dùng khám phá, theo dõi và chuyển đổi liền mạch giữa các ứng dụng.",
      en: "HNT Ecosystem Hub serves as the unified launcher and coordination dashboard for every active software product built by HnBee Technologies — making discovery, status tracking, and cross-app navigation seamless from a single entry point.",
    },
    highlights: {
      vi: [
        "Danh mục tập trung liên kết HnBeeMusic, CodeLyrics, LyricSync, LoveWeb và các tiện ích mới của HNT.",
        "Hệ thống giao diện tương lai đồng bộ giúp chuyển đổi không gián đoạn giữa web và desktop app.",
        "Triển khai liên tục trên Vercel với vai trò xương sống công nghệ của HNG.",
      ],
      en: [
        "Centralized directory linking HnBeeMusic, CodeLyrics, LyricSync, LoveWeb, and upcoming HNT utilities.",
        "Cohesive futuristic UI system designed for zero-friction switching across web and desktop tools.",
        "Continuously deployed on Vercel as the technical backbone of HNG.",
      ],
    },
    src: `${BASE_PATH}/hnt-hub.svg`,
    screenshots: ["hnt-hub.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.vercel],
    },
    live: "https://hnt-ecosystem-hub.vercel.app/",
  },
  {
    id: "hnbeemusic",
    category: {
      vi: "Web & Windows Electron",
      en: "Web & Electron App",
    },
    title: "HnBeeMusic",
    shortDescription: {
      vi: "Nền tảng nghe nhạc đa nguồn không quảng cáo (tích hợp Spotify, YouTube, SoundCloud, Zing MP3) bản Web & Windows Electron App.",
      en: "Ad-free multi-source music streaming platform integrating Spotify, YouTube, SoundCloud, and Zing MP3 on Web & Windows Electron.",
    },
    headline: {
      vi: "Nền Tảng Nghe Nhạc Đa Nguồn Không Quảng Cáo — Web & Electron",
      en: "Ad-Free Multi-Source Music Platform — Web & Windows Electron",
    },
    summary: {
      vi: "HnBeeMusic hợp nhất kho nhạc từ Spotify, YouTube, SoundCloud và Zing MP3 trong một trải nghiệm nghe nhạc liền mạch không quảng cáo. Được phát triển đồng thời cho trình duyệt Web và ứng dụng Windows Desktop đóng gói bằng Electron.",
      en: "HnBeeMusic brings together tracks from Spotify, YouTube, SoundCloud, and Zing MP3 inside one distraction-free listening experience. Engineered both as a responsive web app and a native Windows desktop client powered by Electron.",
    },
    highlights: {
      vi: [
        "Tìm kiếm và phát nhạc đa nguồn không quảng cáo xuyên suốt 4 nền tảng âm nhạc lớn.",
        "Hỗ trợ đầy đủ trên nền Web và đóng gói thành ứng dụng Windows Electron chuyên dụng.",
        "Tối ưu trải nghiệm cho thính giả và nghệ sĩ độc lập thuộc hệ sinh thái HNT / HnBeeRecordings.",
      ],
      en: [
        "Unified search and uninterrupted ad-free playback across four major audio platforms.",
        "Available on the browser and packaged as a dedicated Windows Electron application.",
        "Built for listeners and independent artists within the HNT / HnBeeRecordings ecosystem.",
      ],
    },
    src: `${BASE_PATH}/hnbeemusic.svg`,
    screenshots: ["hnbeemusic.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.electron,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.vercel,
      ],
    },
    live: "https://hnbeemusic.vercel.app/",
  },
  {
    id: "codelyrics",
    category: {
      vi: "Ứng dụng Web Sáng tạo",
      en: "Creative Web App",
    },
    title: "CodeLyrics",
    shortDescription: {
      vi: "Ứng dụng hiển thị lời bài hát phong cách lập trình viên với giao diện IDE và hiệu ứng syntax hiện đại.",
      en: "Developer-styled interactive lyrics display that transforms songs into syntax-highlighted code aesthetics.",
    },
    headline: {
      vi: "Hiển Thị Lời Bài Hát Phong Cách Lập Trình Viên",
      en: "Developer-Inspired Lyrics Visualizer",
    },
    summary: {
      vi: "CodeLyrics tái định nghĩa cách hiển thị và chia sẻ lời bài hát bằng phong cách trình soạn thảo code, tô sáng cú pháp và chuyển dòng mượt mà — giao điểm giữa văn hóa lập trình và cảm xúc âm nhạc.",
      en: "CodeLyrics reimagines how song lyrics are read and shared by styling verses with IDE typography, syntax-inspired visual cues, and smooth line transitions — bridging software engineering culture with music storytelling.",
    },
    highlights: {
      vi: [
        "Giao diện tối chuẩn IDE với typography monospace sắc nét và làm nổi bật câu hát đang phát.",
        "Lý tưởng để chia sẻ hình ảnh, dựng lyric video và thể hiện cá tính developer.",
        "Tối ưu tải tức thì và vận hành mượt mà trên Vercel.",
      ],
      en: [
        "Editor-inspired dark UI with crisp monospace typography and active line highlighting.",
        "Designed for clean visual sharing, music videos, and developer aesthetics.",
        "Lightweight, instant-load web experience hosted on Vercel.",
      ],
    },
    src: `${BASE_PATH}/codelyrics.svg`,
    screenshots: ["codelyrics.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [PROJECT_SKILLS.vercel],
    },
    live: "https://codelyrics.vercel.app/",
  },
  {
    id: "lyricsync",
    category: {
      vi: "Công cụ Âm thanh",
      en: "Audio Tooling",
    },
    title: "LyricSync",
    shortDescription: {
      vi: "Công cụ đồng bộ hóa lời bài hát theo thời gian thực với độ chính xác từng mili-giây.",
      en: "Real-time lyric synchronization utility for timestamping, previewing, and exporting precision-synced lyrics.",
    },
    headline: {
      vi: "Công Cụ Đồng Bộ Lời Bài Hát Thời Gian Thực Của HNT",
      en: "Real-Time Lyric Synchronization Studio by HNT",
    },
    summary: {
      vi: "LyricSync đơn giản hóa quy trình đồng bộ lời bài hát với bản thu âm theo thời gian thực. Được xây dựng cho nhạc sĩ, producer và các ứng dụng nghe nhạc cần timestamp chuẩn xác mà không tốn thời gian chỉnh thủ công.",
      en: "LyricSync streamlines the workflow of synchronizing lyrics with audio tracks in real time. Built for musicians, producers, and music apps that demand accurate millisecond timestamps without tedious manual editing.",
    },
    highlights: {
      vi: [
        "Gắn mốc thời gian trực tiếp theo nhịp bài hát đang phát bằng thao tác phím nhanh.",
        "Xem trước trực quan tức thì để kiểm tra độ khớp vocal trước khi xuất file.",
        "Kết hợp trực tiếp với quy trình sản xuất của HnBeeMusic và HnBeeRecordings.",
      ],
      en: [
        "Interactive real-time lyric tapping and timestamp calibration while audio plays.",
        "Instant live preview to verify vocal alignment before exporting.",
        "Pairs directly with HnBeeMusic and HnBeeRecordings production pipelines.",
      ],
    },
    src: `${BASE_PATH}/lyricsync.svg`,
    screenshots: ["lyricsync.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.vercel],
    },
    live: "https://lyricsync-hnt.vercel.app/",
  },
  {
    id: "loveweb",
    category: {
      vi: "Ứng dụng Full-Stack",
      en: "Full-Stack App",
    },
    title: "LoveWeb",
    shortDescription: {
      vi: "Ứng dụng web kết nối cặp đôi full-stack với mã ghép đôi, chat real-time và lưu trữ kỷ niệm (Next.js, Supabase).",
      en: "Full-stack couple connection platform featuring pairing codes, real-time messaging, and shared memory storage built with Next.js & Supabase.",
    },
    headline: {
      vi: "Ứng Dụng Kết Nối Cặp Đôi & Lưu Trữ Kỷ Niệm Full-Stack",
      en: "Full-Stack Couple Connection & Memory Platform",
    },
    summary: {
      vi: "LoveWeb là ứng dụng web full-stack xây dựng bằng Next.js và Supabase, cho phép các cặp đôi liên kết qua mã ghép đôi riêng tư, trò chuyện real-time và lưu giữ các cột mốc, khoảnh khắc đáng nhớ.",
      en: "LoveWeb is an intimate full-stack web application engineered with Next.js and Supabase, enabling couples to link accounts via private pairing codes, communicate through real-time chat, and archive shared milestones and memories.",
    },
    highlights: {
      vi: [
        "Hệ thống mã ghép đôi duy nhất tạo không gian riêng tư cho hai người.",
        "Chat thời gian thực vận hành bằng Supabase Realtime và lưu trữ PostgreSQL.",
        "Kho lưu trữ kỷ niệm trên đám mây giúp ghi lại hình ảnh và những ngày quan trọng.",
      ],
      en: [
        "Unique pairing code system creating dedicated private spaces for two partners.",
        "Real-time chat powered by Supabase Realtime channels and PostgreSQL persistence.",
        "Curated memory vault with cloud storage for preserving photos and key dates.",
      ],
    },
    liveLabel: {
      vi: "Xem trên GitHub",
      en: "View on GitHub",
    },
    src: `${BASE_PATH}/loveweb.svg`,
    screenshots: ["loveweb.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.github,
      ],
    },
    live: "https://github.com/HnguynbeeIT/loveweb",
    github: "https://github.com/HnguynbeeIT/loveweb",
  },
];

export default projects;
