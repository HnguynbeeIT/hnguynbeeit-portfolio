"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import { Application, SPEObject, SplineEvent } from "@splinetool/runtime";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Spline = React.lazy(() => import("@splinetool/react-spline"));
import { Skill, SkillNames, SKILLS } from "@/data/constants";
import { cn, sleep } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePreloader } from "./preloader";
import { useLanguage } from "@/contexts/language";

gsap.registerPlugin(ScrollTrigger);

const STATES = {
  hero: {
    desktop: {
      scale: { x: 0.25, y: 0.25, z: 0.25 },
      position: { x: 400, y: -200, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0.14, y: 0.14, z: 0.14 },
      position: { x: 0, y: -220, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  about: {
    desktop: {
      scale: { x: 0.25, y: 0.25, z: 0.25 },
      position: { x: 400, y: -200, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0.14, y: 0.14, z: 0.14 },
      position: { x: 0, y: -220, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  skills: {
    desktop: {
      scale: { x: 0.33, y: 0.33, z: 0.33 },
      position: { x: 0, y: -125, z: 0 },
      rotation: {
        x: 0,
        y: Math.PI / 14,
        z: 0,
      },
    },
    mobile: {
      scale: { x: 0.17, y: 0.17, z: 0.17 },
      position: { x: 0, y: -105, z: 0 },
      rotation: {
        x: 0,
        y: Math.PI / 8,
        z: 0,
      },
    },
  },
  projects: {
    desktop: {
      scale: { x: 0.25, y: 0.25, z: 0.25 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0.16, y: 0.16, z: 0.16 },
      position: { x: 0, y: 150, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  contact: {
    desktop: {
      scale: { x: 0.25, y: 0.25, z: 0.25 },
      position: { x: 500, y: -250, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0.16, y: 0.16, z: 0.16 },
      position: { x: 0, y: 150, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
};

type Section = "hero" | "about" | "skills" | "projects" | "contact";

const AnimatedBackground = () => {
  const { isLoading, bypassLoading } = usePreloader();
  const { lang } = useLanguage();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const splineContainer = useRef<HTMLDivElement>(null);
  const [splineApp, setSplineApp] = useState<Application>();

  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activeSection, setActiveSection] = useState<Section>("hero");

  const isCanvasVisible = activeSection === "hero" || activeSection === "skills";
  const isSkillsInteractive = activeSection === "skills";

  const keyboardStates = (section: Section) => {
    return STATES[section][isMobile ? "mobile" : "desktop"];
  };

  const handleMouseHover = (e: SplineEvent) => {
    if (!splineApp || selectedSkill?.name === e.target.name) return;

    if (e.target.name === "body" || e.target.name === "platform") {
      setSelectedSkill(null);
    } else {
      const skill = SKILLS[e.target.name as SkillNames];
      if (skill && (!selectedSkill || selectedSkill.name !== e.target.name)) {
        setSelectedSkill(skill);
      }
    }
  };

  // Permanently hide built-in Spline 3D floating text so it NEVER overlaps the 3D keyboard
  useEffect(() => {
    if (!splineApp) return;
    const textObjectNames = [
      "text-desktop-dark",
      "text-desktop",
      "text-mobile-dark",
      "text-mobile",
    ];
    textObjectNames.forEach((name) => {
      const obj = splineApp.findObjectByName(name);
      if (obj) obj.visible = false;
    });
    if (splineApp.getVariable("heading") !== undefined) {
      splineApp.setVariable("heading", "");
    }
    if (splineApp.getVariable("desc") !== undefined) {
      splineApp.setVariable("desc", "");
    }
  }, [splineApp, activeSection]);

  // Initialize Spline interactions & GSAP ScrollTriggers
  useEffect(() => {
    if (!splineApp) return;
    handleSplineInteractions();
    const triggers = handleGsapAnimations();
    return () => {
      triggers?.forEach((t) => t.kill());
    };
  }, [splineApp, isMobile]);

  // Idle rotation only on hero
  useEffect(() => {
    let rotateKeyboard: gsap.core.Tween | undefined;
    if (!splineApp) return;
    const kbd: SPEObject | undefined = splineApp.findObjectByName("keyboard");
    if (!kbd) return;

    if (activeSection === "hero") {
      rotateKeyboard = gsap.to(kbd.rotation, {
        y: Math.PI * 2 + kbd.rotation.y,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });
    } else {
      setSelectedSkill((prev) => (activeSection === "skills" ? prev : null));
    }

    return () => {
      rotateKeyboard?.kill();
    };
  }, [activeSection, splineApp]);

  const [keyboardRevealed, setKeyboardRevealed] = useState(false);

  useEffect(() => {
    if (!splineApp || isLoading || keyboardRevealed) return;
    revealKeyCaps();
  }, [splineApp, isLoading, keyboardRevealed]);

  const revealKeyCaps = async () => {
    if (!splineApp) return;
    const kbd = splineApp.findObjectByName("keyboard");
    if (!kbd) return;
    kbd.visible = false;
    await sleep(300);
    kbd.visible = true;
    setKeyboardRevealed(true);
    gsap.fromTo(
      kbd.scale,
      { x: 0.01, y: 0.01, z: 0.01 },
      {
        x: keyboardStates(activeSection).scale.x,
        y: keyboardStates(activeSection).scale.y,
        z: keyboardStates(activeSection).scale.z,
        duration: 1.4,
        ease: "elastic.out(1, 0.6)",
      }
    );

    const allObjects = splineApp.getAllObjects();
    const keycaps = allObjects.filter((obj) => obj.name === "keycap");
    await sleep(700);
    if (isMobile) {
      const mobileKeyCaps = allObjects.filter(
        (obj) => obj.name === "keycap-mobile"
      );
      mobileKeyCaps.forEach((keycap) => {
        keycap.visible = true;
      });
    } else {
      const desktopKeyCaps = allObjects.filter(
        (obj) => obj.name === "keycap-desktop"
      );
      desktopKeyCaps.forEach(async (keycap, idx) => {
        await sleep(idx * 55);
        keycap.visible = true;
      });
    }
    keycaps.forEach(async (keycap, idx) => {
      keycap.visible = false;
      await sleep(idx * 55);
      keycap.visible = true;
      gsap.fromTo(
        keycap.position,
        { y: 200 },
        { y: 50, duration: 0.5, delay: 0.1, ease: "bounce.out" }
      );
    });
  };

  const handleSplineInteractions = () => {
    if (!splineApp) return;
    splineApp.addEventListener("keyDown", (e) => {
      if (!splineApp) return;
      const skill = SKILLS[e.target.name as SkillNames];
      if (!skill) return;
      setSelectedSkill(skill);
    });
    splineApp.addEventListener("mouseDown", (e) => {
      if (!splineApp) return;
      const skill = SKILLS[e.target.name as SkillNames];
      if (!skill) return;
      setSelectedSkill(skill);
    });
    splineApp.addEventListener("mouseHover", handleMouseHover);
  };

  const animateKeyboardTo = (kbd: SPEObject, section: Section) => {
    const state = keyboardStates(section);
    gsap.to(kbd.scale, { ...state.scale, duration: 0.85, overwrite: "auto" });
    gsap.to(kbd.position, {
      ...state.position,
      duration: 0.85,
      overwrite: "auto",
    });
    gsap.to(kbd.rotation, {
      ...state.rotation,
      duration: 0.85,
      overwrite: "auto",
    });
  };

  const handleGsapAnimations = () => {
    if (!splineApp) return [];
    const kbd: SPEObject | undefined = splineApp.findObjectByName("keyboard");
    if (!kbd || !splineContainer.current) return [];

    gsap.set(kbd.scale, { ...keyboardStates("hero").scale });
    gsap.set(kbd.position, { ...keyboardStates("hero").position });

    const createdTriggers: ScrollTrigger[] = [];

    // Hide 3D keyboard cleanly when entering About HNG
    createdTriggers.push(
      ScrollTrigger.create({
        trigger: "#about",
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => setActiveSection("about"),
        onEnterBack: () => setActiveSection("about"),
        onLeaveBack: () => {
          setActiveSection("hero");
          animateKeyboardTo(kbd, "hero");
        },
      })
    );

    // Show interactive 3D keyboard only inside the Skills 3D stage
    createdTriggers.push(
      ScrollTrigger.create({
        trigger: "#skills-stage",
        start: "top 60%",
        end: "bottom 40%",
        onEnter: () => {
          setActiveSection("skills");
          animateKeyboardTo(kbd, "skills");
        },
        onEnterBack: () => {
          setActiveSection("skills");
          animateKeyboardTo(kbd, "skills");
        },
        onLeave: () => setActiveSection("projects"),
        onLeaveBack: () => setActiveSection("about"),
      })
    );

    // Keep 3D keyboard hidden on Projects & Contact sections
    createdTriggers.push(
      ScrollTrigger.create({
        trigger: "#projects",
        start: "top 85%",
        onEnter: () => setActiveSection("projects"),
        onEnterBack: () => setActiveSection("projects"),
      })
    );

    createdTriggers.push(
      ScrollTrigger.create({
        trigger: "#contact",
        start: "top 85%",
        onEnter: () => setActiveSection("contact"),
        onEnterBack: () => setActiveSection("contact"),
      })
    );

    return createdTriggers;
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-0 w-full h-screen transition-opacity duration-500 ease-out",
        isCanvasVisible ? "opacity-100" : "opacity-0 pointer-events-none",
        isSkillsInteractive || activeSection === "hero"
          ? "pointer-events-auto"
          : "pointer-events-none"
      )}
      aria-hidden={!isCanvasVisible}
    >
      <Suspense fallback={null}>
        <Spline
          ref={splineContainer}
          onLoad={(app: Application) => {
            setSplineApp(app);
            bypassLoading();
          }}
          scene="/assets/skills-keyboard.spline"
        />
      </Suspense>

      {/* Dedicated, non-overlapping Selected Skill Detail Panel positioned cleanly ABOVE the 3D keyboard */}
      {isSkillsInteractive && (
        <div
          id="skill-detail-panel"
          className="pointer-events-none fixed top-[156px] sm:top-[176px] left-1/2 -translate-x-1/2 z-30 w-[92vw] max-w-2xl px-2"
        >
          <div className="rounded-2xl border border-zinc-300/80 dark:border-zinc-700/90 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl px-5 py-3.5 shadow-2xl transition-all duration-200 min-h-[78px] flex flex-col justify-center">
            {selectedSkill ? (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4">
                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-white/20"
                    style={{ backgroundColor: selectedSkill.color }}
                  />
                  <span className="font-display font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-[-0.02em]">
                    {selectedSkill.label[lang]}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.05em] px-2 py-0.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                    {selectedSkill.category[lang]}
                  </span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-slate-300 leading-snug sm:text-right">
                  {selectedSkill.shortDescription[lang]}
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 text-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                  {lang === "vi"
                    ? "Di chuột hoặc bấm vào bất kỳ phím nào trên bàn phím 3D bên dưới để xem chi tiết kỹ năng."
                    : "Hover or click any keycap on the 3D keyboard below to inspect skill details."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimatedBackground;
