import { Link } from "@/types";
import { config } from "@/data/config";

const links: Link[] = [
  {
    title: { vi: "Trang chủ", en: "Home" },
    href: "/",
    thumbnail: "/assets/nav-link-previews/landing.png",
  },
  {
    title: { vi: "Giới thiệu", en: "About" },
    href: "/#about",
    thumbnail: "/assets/nav-link-previews/landing.png",
  },
  {
    title: { vi: "Kỹ năng", en: "Skills" },
    href: "/#skills",
    thumbnail: "/assets/nav-link-previews/skills.png",
  },
  {
    title: { vi: "Dự án", en: "Projects" },
    href: "/#projects",
    thumbnail: "/assets/nav-link-previews/projects.png",
  },
  {
    title: { vi: "Cổng HNG", en: "HNG Portal" },
    href: config.social.hngPortal,
    target: "_blank",
    thumbnail: "/assets/nav-link-previews/projects.png",
  },
  {
    title: { vi: "Liên hệ", en: "Contact" },
    href: "/#contact",
    thumbnail: "/assets/nav-link-previews/contact.png",
  },
];

export { links };
