import { config } from "@/data/config";
import type { Lang } from "@/contexts/language";

const footer: {
  title: Record<Lang, string>;
  href: string;
  external?: boolean;
}[] = [
  {
    title: { vi: "Cổng HNG", en: "HNG Portal" },
    href: config.social.hngPortal,
    external: true,
  },
  {
    title: { vi: "HNT Hub", en: "HNT Hub" },
    href: config.social.hntHub,
    external: true,
  },
  {
    title: { vi: "Giới thiệu", en: "About" },
    href: "/about",
  },
  {
    title: { vi: "Dự án", en: "Projects" },
    href: "/projects",
  },
];

export { footer };
