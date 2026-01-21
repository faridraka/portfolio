"use client";

import Image from "next/image";
import SectionTitle from "./global/SectionTitle";
import { projects } from "@/data/project";
import Link from "next/link";

export default function ProjectSection() {
  return (
    <section className="mt-20 " id="projects">
      <SectionTitle label={"MY PROJECTS"} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-between items-stretch mt-20">
        {projects.map((project, index) => {
          return (
            <div
              className="w-full flex flex-col gap-3 items-center bg-rich-black-2 hover:shadow-xs hover:shadow-vivid-yellow-9 transition-all duration-300 ease-out rounded-xl group"
              key={index}
            >
              <div className="relative">
                <Image
                  src={project.image || "https://placehold.co/1280x720.png"}
                  width={1280}
                  height={720}
                  alt="Project Image"
                  className="object-cover w-full rounded-xl blur-none group-hover:blur-[2px] transition-all 400 ease-in"
                />
                <Link
                  href={project.demo}
                  target="_blank"
                  className="text-lg bg-rich-black-7 p-2 rounded-lg opacity-0 group-hover:opacity-100 absolute bottom-0 group-hover:bottom-1/2 right-1/2 translate-1/2 transition-all duration-500 ease-in-out"
                >
                  See Details{" "}
                </Link>
              </div>
              <h3 className="text-center text-vivid-yellow-5 text-2xl font-semibold">
                {project.title}
              </h3>
              <p className="text-sm text-center text-gray-400 px-8">
                {project.descritpion}
              </p>
              <div className="flex flex-row gap-4 pb-4 pt-2">
                {project.techs.map(({ name, icon: Icon, color }) => {
                  return (
                    <div
                      key={name}
                      className="flex items-center gap-2 relative"
                    >
                      <Icon className={`size-10 p-2rounded-full ${color}`} />
                      <span className="text-[10px] text-center p-1 bg-rich-black-6 text-white rounded-md absolute -top-6 right-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity 200 ease-in-out">
                        {name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
