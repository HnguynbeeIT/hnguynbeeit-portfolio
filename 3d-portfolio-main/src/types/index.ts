import type { Lang } from "@/contexts/language";

export interface Link {
  title: Record<Lang, string>;
  href: string;
  thumbnail: string;
  target?: string;
}
