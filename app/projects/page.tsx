import type { Metadata } from "next";
import { ProjectList } from "@/app/utils";
import { ProjectType } from "@/app/types";
import { Project } from "../components/Project";

export const metadata: Metadata = {
  title: "Projects — Tukang Data",
  description:
    "Selected work by Thosan (Seceng): interactive maps, dashboards, data platforms, and fullstack web apps.",
};

export default function Projects() {
  return (
    <section className="flex flex-col gap-12">
      <div className="reveal">
        <h1 className="text-4xl sm:text-5xl font-bold">Projects</h1>
        <p className="text-gray-300 text-lg mt-3">Newest first. All live, click through.</p>
      </div>
      <div className="flex flex-col gap-14">
        {ProjectList.map((project: ProjectType) => (
          <Project key={`project-item-${project.title}`} {...project} />
        ))}
      </div>
    </section>
  );
}
