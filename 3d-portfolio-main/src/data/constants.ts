import type { Lang } from "@/contexts/language";

export enum SkillNames {
  PY = "py",
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  NESTJS = "nestjs",
  DJANGO = "django",
  FLASK = "flask",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  REDIS = "redis",
  PRISMA = "prisma",
  GIT = "git",
  GITHUB = "github",
  NPM = "npm",
  LINUX = "linux",
  DOCKER = "docker",
  NGINX = "nginx",
  VERCEL = "vercel",
}

export type LocalizedText = Record<Lang, string>;

export type Skill = {
  id: number;
  name: string;
  category: LocalizedText;
  label: LocalizedText;
  shortDescription: LocalizedText;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PY]: {
    id: 1,
    name: "py",
    category: { vi: "Dữ liệu & AI", en: "Data & AI" },
    label: { vi: "Python (Dữ liệu & AI)", en: "Python (Data & AI)" },
    shortDescription: {
      vi: "Phân tích dữ liệu và học máy với Pandas, NumPy, Scikit-learn và XGBoost.",
      en: "Data analysis & machine learning with Pandas, NumPy, Scikit-learn, and XGBoost.",
    },
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.JS]: {
    id: 2,
    name: "js",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "JavaScript", en: "JavaScript" },
    shortDescription: {
      vi: "Ngôn ngữ cốt lõi vận hành các ứng dụng web tương tác, công cụ desktop và sản phẩm HNT.",
      en: "Core runtime powering interactive web apps, desktop tools, and HNT products.",
    },
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 3,
    name: "ts",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "TypeScript", en: "TypeScript" },
    shortDescription: {
      vi: "An toàn kiểu dữ liệu xuyên suốt từ frontend Next.js, API cho đến ứng dụng Electron.",
      en: "End-to-end type safety across Next.js frontends, APIs, and Electron apps.",
    },
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 4,
    name: "html",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "HTML5", en: "HTML5" },
    shortDescription: {
      vi: "Cấu trúc ngữ nghĩa chuẩn mực và nền tảng tối ưu khả năng tiếp cận cho giao diện web.",
      en: "Semantic structure and accessible foundations for every web interface.",
    },
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 5,
    name: "css",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "CSS3 & Chuyển động", en: "CSS3 & Motion" },
    shortDescription: {
      vi: "Bố cục responsive, giao diện dark glassmorphism và các hiệu ứng tương tác mượt mà.",
      en: "Responsive layouts, dark glassmorphism, and fluid micro-interactions.",
    },
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 6,
    name: "react",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "React", en: "React" },
    shortDescription: {
      vi: "Kiến trúc component tốc độ cao cho hệ sinh thái ứng dụng của HNT - HnBee Technologies.",
      en: "Component-driven architecture for fast, reactive interfaces across HNT.",
    },
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 7,
    name: "nextjs",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "Next.js", en: "Next.js" },
    shortDescription: {
      vi: "Framework full-stack chủ lực đứng sau HNG Portal, HNT Ecosystem Hub và LoveWeb.",
      en: "Primary full-stack framework powering HNG Portal, HNT Hub, and LoveWeb.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 8,
    name: "tailwind",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "Tailwind CSS", en: "Tailwind CSS" },
    shortDescription: {
      vi: "Hệ thống thiết kế utility-first giúp triển khai giao diện đồng bộ và sắc nét.",
      en: "Utility-first design systems engineered for rapid, consistent UI delivery.",
    },
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 9,
    name: "nodejs",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "Node.js", en: "Node.js" },
    shortDescription: {
      vi: "Môi trường backend cho REST API, xử lý thời gian thực và ứng dụng desktop Electron.",
      en: "Backend runtime for REST APIs, real-time tooling, and Electron apps.",
    },
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 10,
    name: "express",
    category: { vi: "Web & Ứng dụng", en: "Web & App Dev" },
    label: { vi: "Express", en: "Express" },
    shortDescription: {
      vi: "Định tuyến server gọn nhẹ và middleware linh hoạt cho các dịch vụ backend.",
      en: "Lightweight server routing and middleware for backend services.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.NESTJS]: {
    id: 11,
    name: "nestjs",
    category: { vi: "Ứng dụng Desktop", en: "Desktop App" },
    label: { vi: "Electron", en: "Electron" },
    shortDescription: {
      vi: "Đóng gói ứng dụng Windows desktop mượt mà cho các sản phẩm như HnBeeMusic.",
      en: "Cross-platform Windows desktop packaging for apps like HnBeeMusic.",
    },
    color: "#47848f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg",
  },
  [SkillNames.DJANGO]: {
    id: 12,
    name: "django",
    category: { vi: "Hệ thống Nhúng", en: "Embedded Systems" },
    label: { vi: "C / C++ Nhúng", en: "C / C++ Embedded" },
    shortDescription: {
      vi: "Lập trình vi điều khiển PIC16F877A (CCS C), 8051 và kiểm thử phần cứng thực tế.",
      en: "Firmware in CCS C for PIC16F877A and 8051 microcontrollers + Proteus.",
    },
    color: "#00599c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  [SkillNames.FLASK]: {
    id: 13,
    name: "flask",
    category: { vi: "Hệ thống Nhúng", en: "Embedded Systems" },
    label: { vi: "Mô phỏng mạch Proteus", en: "Proteus Simulation" },
    shortDescription: {
      vi: "Thiết kế sơ đồ nguyên lý và mô phỏng mạch vi điều khiển cho các bài toán điện tử - viễn thông.",
      en: "Hardware schematic design and MCU circuit verification for embedded labs.",
    },
    color: "#06b6d4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/embeddedc/embeddedc-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 14,
    name: "postgres",
    category: { vi: "Cơ sở dữ liệu", en: "Database" },
    label: { vi: "Neon PostgreSQL", en: "Neon PostgreSQL" },
    shortDescription: {
      vi: "Cơ sở dữ liệu quan hệ serverless hiệu năng cao với Neon PostgreSQL & Supabase.",
      en: "Serverless relational databases with Neon PostgreSQL & Supabase.",
    },
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 15,
    name: "mongodb",
    category: { vi: "Cơ sở dữ liệu", en: "Database" },
    label: { vi: "Supabase", en: "Supabase" },
    shortDescription: {
      vi: "Xác thực, PostgreSQL, chat thời gian thực và lưu trữ đám mây cho LoveWeb.",
      en: "Auth, PostgreSQL, real-time subscriptions, and storage powering LoveWeb.",
    },
    color: "#3ecf8e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  },
  [SkillNames.REDIS]: {
    id: 16,
    name: "redis",
    category: { vi: "Âm nhạc & Sáng tạo", en: "Audio & Creative" },
    label: { vi: "FL Studio & Âm thanh", en: "FL Studio & Audio" },
    shortDescription: {
      vi: "Sản xuất beat Hip-hop/Rap, thu âm vocal và phối khí với FL Studio, BandLab & Suno AI.",
      en: "Hip-hop/Rap beatmaking, vocal production, and Suno AI / BandLab workflows.",
    },
    color: "#f97316",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  [SkillNames.PRISMA]: {
    id: 17,
    name: "prisma",
    category: { vi: "Âm nhạc & Sáng tạo", en: "Audio & Creative" },
    label: { vi: "Nhiếp ảnh & Quay dựng", en: "Photography & Video" },
    shortDescription: {
      vi: "Chỉ đạo sáng tạo & sản xuất hình ảnh chuyên nghiệp (Pentax, Sony) tại HnBeeStudio.",
      en: "Creative Direction & visual production with Pentax and Sony gear at HnBeeStudio.",
    },
    color: "#e11d48",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  },
  [SkillNames.GIT]: {
    id: 18,
    name: "git",
    category: { vi: "Công cụ & Triển khai", en: "Tooling & DevOps" },
    label: { vi: "Git", en: "Git" },
    shortDescription: {
      vi: "Quản lý mã nguồn, phân nhánh sạch và phát hành phiên bản xuyên suốt hệ sinh thái HNT.",
      en: "Structured branching, clean commits, and release workflows across HNT repos.",
    },
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 19,
    name: "github",
    category: { vi: "Công cụ & Triển khai", en: "Tooling & DevOps" },
    label: { vi: "GitHub", en: "GitHub" },
    shortDescription: {
      vi: "Lưu trữ mã nguồn mở và các dự án công nghệ HNT tại tài khoản @HnguynbeeIT.",
      en: "Open-source & HNT ecosystem repositories under @HnguynbeeIT.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.NPM]: {
    id: 20,
    name: "npm",
    category: { vi: "Công cụ & Triển khai", en: "Tooling & DevOps" },
    label: { vi: "NPM & Build Tools", en: "NPM & Tooling" },
    shortDescription: {
      vi: "Quản lý thư viện, kịch bản build tự động và quy trình CI/CD cho web & desktop.",
      en: "Package management, build scripts, and CI/CD pipelines for web & desktop.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  [SkillNames.LINUX]: {
    id: 21,
    name: "linux",
    category: { vi: "Hệ thống & Nhúng", en: "Systems & Embedded" },
    label: { vi: "Tùy biến Linux", en: "Linux Customization" },
    shortDescription: {
      vi: "Cá nhân hóa môi trường Linux, tối ưu dòng lệnh shell và tinh chỉnh hệ thống.",
      en: "Custom Linux environments, shell workflows, and system tuning.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 22,
    name: "docker",
    category: { vi: "Dữ liệu & AI", en: "Data & AI" },
    label: { vi: "Hệ sinh thái Data & ML", en: "Data & ML Stack" },
    shortDescription: {
      vi: "Xử lý dữ liệu và mô hình dự báo bằng Pandas, NumPy, Scikit-learn và XGBoost.",
      en: "Pandas, NumPy, Scikit-learn, and XGBoost for predictive modeling.",
    },
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.NGINX]: {
    id: 23,
    name: "nginx",
    category: { vi: "Triển khai Đám mây", en: "Cloud Deployment" },
    label: { vi: "Netlify", en: "Netlify" },
    shortDescription: {
      vi: "Triển khai tự động các dự án Next.js và web tĩnh với hiệu suất biên ổn định.",
      en: "Automated static & Next.js edge deployments with zero-downtime releases.",
    },
    color: "#00c7b7",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 24,
    name: "vercel",
    category: { vi: "Triển khai Đám mây", en: "Cloud Deployment" },
    label: { vi: "Vercel", en: "Vercel" },
    shortDescription: {
      vi: "Nền tảng hosting production cho HNG Portal, HNT Hub, HnBeeMusic và LyricSync.",
      en: "Production cloud hosting for HNG Portal, HNT Hub, HnBeeMusic, and LyricSync.",
    },
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};

export type SkillGroup = {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: Record<Lang, string[]>;
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "web-app",
    title: {
      vi: "Phát triển Web & Ứng dụng",
      en: "Web & App Development",
    },
    subtitle: {
      vi: "Nền tảng web full-stack và ứng dụng desktop cho HNT / HNG",
      en: "Full-stack web platforms & desktop clients for HNT / HNG",
    },
    items: {
      vi: [
        "Next.js",
        "React",
        "TypeScript / JavaScript",
        "Node.js / Express",
        "Electron",
        "Supabase",
        "Neon PostgreSQL",
        "Vercel",
        "Netlify",
        "Git / GitHub",
      ],
      en: [
        "Next.js",
        "React",
        "TypeScript / JavaScript",
        "Node.js / Express",
        "Electron",
        "Supabase",
        "Neon PostgreSQL",
        "Vercel",
        "Netlify",
        "Git / GitHub",
      ],
    },
  },
  {
    id: "embedded-data-ai",
    title: {
      vi: "Hệ thống Nhúng & Data / AI",
      en: "Embedded & Data / AI",
    },
    subtitle: {
      vi: "Kỹ thuật Điện tử - Viễn thông, mô phỏng mạch & học máy",
      en: "Electronics engineering, circuit simulation & ML workflows",
    },
    items: {
      vi: [
        "C / C++ (CCS C cho PIC16F877A, 8051)",
        "Mô phỏng mạch Proteus",
        "Python (Pandas, NumPy, Scikit-learn, XGBoost)",
        "Tùy biến Linux",
      ],
      en: [
        "C / C++ (CCS C for PIC16F877A, 8051)",
        "Proteus Circuit Simulation",
        "Python (Pandas, NumPy, Scikit-learn, XGBoost)",
        "Linux Customization",
      ],
    },
  },
  {
    id: "creative-audio",
    title: {
      vi: "Sáng tạo & Sản xuất Âm thanh",
      en: "Creative & Audio Production",
    },
    subtitle: {
      vi: "Sản xuất âm nhạc với nghệ danh Guyn & sáng tạo hình ảnh tại HnBeeStudio",
      en: "Music production as Guyn & visual direction at HnBeeStudio",
    },
    items: {
      vi: [
        "FL Studio",
        "BandLab",
        "Suno AI",
        "Nhiếp ảnh & Quay dựng chuyên nghiệp (Pentax, Sony)",
        "Chỉ đạo sáng tạo (Creative Direction)",
      ],
      en: [
        "FL Studio",
        "BandLab",
        "Suno AI",
        "Photography & Videography (Pentax, Sony)",
        "Creative Direction",
      ],
    },
  },
];

export const HNG_ECOSYSTEM = {
  parent: {
    code: "HNG",
    name: "Hyper Next Generation (HNG)",
    role: {
      vi: "Tập đoàn / Tổ chức mẹ",
      en: "Parent Organization",
    },
    description: {
      vi: "Hệ sinh thái công nghệ - sáng tạo đa lĩnh vực do Nguyễn Ngọc Hà Nguyên (Guyn) sáng lập và dẫn dắt, kết nối phát triển phần mềm, truyền thông hình ảnh và âm nhạc độc lập.",
      en: "The overarching creative-tech group founded and led by Nguyen Ngoc Ha Nguyen (Guyn), uniting software innovation, digital media, photography, and independent music production.",
    },
    url: "https://hng-hypernextgenerationgroup.vercel.app/",
  },
  divisions: {
    hnt: {
      code: "HNT",
      badge: {
        vi: "Mảng Công nghệ • Trực thuộc HNG",
        en: "Technology Division • Under HNG",
      },
      name: "HNT — HnBee Technologies",
      description: {
        vi: "Đơn vị công nghệ trực thuộc HNG, tập trung phát triển nền tảng web, ứng dụng thời gian thực, phần mềm desktop và các công cụ âm nhạc dành cho người dùng & lập trình viên.",
        en: "The engineering and software powerhouse under HNG, building web platforms, real-time apps, desktop clients, and developer-focused music tools.",
      },
      url: "https://hnt-ecosystem-hub.vercel.app/",
      cta: {
        vi: "Mở HNT Ecosystem Hub",
        en: "Open HNT Ecosystem Hub",
      },
      highlights: {
        vi: [
          "HNG Portal & HNT Ecosystem Hub",
          "HnBeeMusic (Web & Windows Electron App)",
          "CodeLyrics, LyricSync & LoveWeb",
        ],
        en: [
          "HNG Portal & HNT Ecosystem Hub",
          "HnBeeMusic (Web & Windows Electron)",
          "CodeLyrics, LyricSync & LoveWeb",
        ],
      },
    },
    hnm: {
      code: "HNM",
      badge: {
        vi: "Mảng Truyền thông & Sáng tạo • Trực thuộc HNG",
        en: "Media & Creative Division • Under HNG",
      },
      name: {
        vi: "HNM — Truyền thông & Sáng tạo",
        en: "HNM — Media & Creative",
      },
      subBrands: [
        {
          name: "HnBeeStudio",
          founded: { vi: "Thành lập 2022", en: "Est. 2022" },
          description: {
            vi: "Nhiếp ảnh, Quay phim và Creative Direction (quy trình sản xuất với Pentax & Sony).",
            en: "Photography, Videography & Creative Direction (Pentax & Sony production workflows).",
          },
        },
        {
          name: "HnBeeRecordings",
          founded: { vi: "Hãng thu âm độc lập", en: "Independent Label" },
          description: {
            vi: "Hãng thu âm & phát hành nhạc độc lập cho nghệ sĩ Guyn trên Spotify, Zing MP3, SoundCloud và YouTube.",
            en: "Independent record label & music distribution for artist Guyn across Spotify, Zing MP3, SoundCloud, and YouTube.",
          },
        },
      ],
    },
  },
};

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thank you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
