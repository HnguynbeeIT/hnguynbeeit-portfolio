"use client";
import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
  useModal,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";

import SmoothScroll from "../smooth-scroll";
import projects, { Project, ProjectDetailContent } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language";

const ProjectsSection = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="projects"
      className="relative z-10 max-w-7xl mx-auto min-h-screen px-4 pb-24"
    >
      <Link href={"#projects"}>
        <h2
          className={cn(
            "font-display font-black tracking-[-0.035em] leading-[1.08] bg-clip-text text-4xl text-center text-transparent md:text-7xl pt-16",
            "bg-gradient-to-b from-black/95 to-black/60",
            "dark:bg-gradient-to-b dark:from-white dark:to-white/45 mb-14 md:mb-20"
          )}
        >
          {lang === "vi" ? "DỰ ÁN NỔI BẬT" : "PROJECTS"}
        </h2>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Modall key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

const ModalCancelButton = () => {
  const { setOpen } = useModal();
  const { lang } = useLanguage();
  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      className="cursor-pointer px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-black dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:text-white border border-gray-300 rounded-md text-sm font-bold w-28 transition-colors"
    >
      {lang === "vi" ? "Đóng" : "Close"}
    </button>
  );
};

const Modall = ({ project }: { project: Project }) => {
  const { lang } = useLanguage();

  return (
    <div className="flex items-center justify-center">
      <Modal>
        <ModalTrigger className="bg-transparent flex justify-center group/modal-btn w-full p-0 cursor-pointer">
          <div
            className="relative w-full max-w-[400px] h-auto rounded-xl overflow-hidden border border-zinc-700/80 bg-zinc-950 shadow-xl transition-all duration-300 group-hover/modal-btn:-translate-y-1 group-hover/modal-btn:border-zinc-400"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute w-full h-full top-0 left-0 object-cover group-hover/modal-btn:scale-[1.05] transition-transform duration-300"
              src={project.src}
              alt={project.title}
              width={600}
              height={400}
            />
            <div className="absolute w-full h-3/5 bottom-0 left-0 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none">
              <div className="flex flex-col h-full items-start justify-end p-5 gap-1.5">
                <div className="font-display font-extrabold text-base md:text-lg text-left text-white leading-snug">
                  {project.title}
                </div>
                <div className="text-xs bg-white text-black rounded-lg w-fit px-2.5 py-0.5 font-sans font-bold">
                  {project.category[lang]}
                </div>
              </div>
            </div>
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectContents project={project} />
            </ModalContent>
          </SmoothScroll>
          <ModalFooter className="gap-4">
            <ModalCancelButton />
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                type="button"
                className="cursor-pointer bg-black hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black text-sm font-bold px-3 py-1.5 rounded-md border border-black w-28 transition-colors"
              >
                {lang === "vi" ? "Truy cập" : "Visit"}
              </button>
            </Link>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  const { lang } = useLanguage();

  return (
    <>
      <h4 className="font-display text-lg md:text-2xl text-slate-900 dark:text-white font-black text-center mb-8">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="font-sans text-sm font-semibold mt-1 text-neutral-600 dark:text-neutral-400">
            Frontend
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
        {project.skills.backend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="font-sans text-sm font-semibold mt-1 text-neutral-600 dark:text-neutral-400">
              {lang === "vi" ? "Nền tảng & Backend" : "Platform & Backend"}
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>
      <ProjectDetailContent project={project} lang={lang} />
    </>
  );
};
