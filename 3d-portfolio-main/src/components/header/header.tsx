"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { useLanguage } from "@/contexts/language";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const { lang, setLang } = useLanguage();

  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .9)" : "transparent",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0,
        duration: 0.8,
      }}
    >
      <div className={cn(styles.bar, "flex items-center justify-between")}>
        <Link href="/" className="flex items-center justify-center">
          <Button
            variant={"link"}
            className="text-sm sm:text-base font-display font-extrabold tracking-tight"
          >
            {lang === "vi" ? config.fullNameVi : config.author}
          </Button>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <OnlineUsers />

          {/* VI / EN Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/90 p-0.5 font-mono text-[11px] font-bold tracking-[0.04em]"
          >
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={cn(
                "cursor-pointer px-2 py-0.5 rounded-full transition-colors",
                lang === "vi"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              )}
              aria-pressed={lang === "vi"}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "cursor-pointer px-2 py-0.5 rounded-full transition-colors",
                lang === "en"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              )}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          <FunnyThemeToggle className="w-6 h-6 mr-1 sm:mr-2" />

          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            className={cn(
              styles.el,
              "m-0 px-2 h-8 bg-transparent flex items-center justify-center font-display font-bold"
            )}
          >
            <div className="relative flex items-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p
                variants={opacity}
                animate={isActive ? "open" : "closed"}
              >
                {lang === "vi" ? "Đóng" : "Close"}
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            ></div>
          </Button>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
