"use client";
import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import React, { useEffect } from "react";
import NyanCat from "./nyan-cat";

const EasterEggs = () => {
  const { isDevToolsOpen } = useDevToolsOpen();
  useEffect(() => {
    if (!isDevToolsOpen) return;
    if (typeof console !== "undefined") {
      console.clear();
      console.log(
        "%cWhoa, look at you! 🕵️‍♂️\n" +
          "You discovered the HNG developer console! 🔍\n" +
          "Want to see some magic? ✨\n" +
          "Type %cguyn%c or %chng%c and hit enter! 🚀",
        "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
        "color: #00FF00; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
        "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;",
        "color: #38BDF8; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;",
        "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;"
      );

      ["guyn", "Guyn", "GUYN", "nguyen", "Nguyen", "hng", "HNG"].forEach(
        (name) => {
          // @ts-ignore
          if (Object.hasOwn(window, name)) return;
          Object.defineProperty(window, name, {
            get() {
              console.log(
                "%c✨ Hyper Next Generation (HNG) ✨\n\n" +
                  "Welcome to Nguyen Ngoc Ha Nguyen (Guyn)'s workspace! 🎧💻\n" +
                  "HNT (HnBee Technologies) • HNM (HnBeeStudio & HnBeeRecordings)\n" +
                  "Portal: https://hng-hypernextgenerationgroup.vercel.app/",
                "color: #38BDF8; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:10px"
              );

              const timer = setTimeout(() => {
                console.log(
                  "%cPssttt! 🤫\n\n" +
                    "Press 'n' on the viewport for a surprise! 🐱✨",
                  "color: #FF69B4; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;"
                );
                clearTimeout(timer);
              }, 5000);
              return "";
            },
          });
        }
      );
    }
  }, [isDevToolsOpen]);

  return (
    <>
      <NyanCat />
    </>
  );
};

export default EasterEggs;
