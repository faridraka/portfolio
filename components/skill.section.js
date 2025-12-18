import { skills } from "@/data/skills";
import SectionTitle from "./global/SectionTitle";

export default function SkillSection() {
  return (
    <section className="mt-20 w-full" id="skills">
      <SectionTitle label={"MY SKILLS"} />
      <div className="grid grid-cols-3 md:grid-cols-5 xl:grid-cols-6 justify-items-center items-stretch gap-2 md:gap-4 mt-10">
        {skills.map(({ name, icon: Icon, color }, index) => {
          return(
            <div key={index} className="w-full flex flex-col justify-center items-center gap-2 bg-rich-black-1 hover:bg-rich-black-4 p-4 lg:p-6 hover:scale-[1.1] rounded-lg border border-rich-black-6 transition-all duration-300 ease-out relative overflow-hidden">
              <Icon className={`size-8 md:size-10 lg:size-11 xl:size-12 ${color}`} />
              <h5 className="text-xs md:text-base lg:text-md font-medium text-center">{name}</h5>

              <div className="w-2/3 h-px absolute bg-linear-60 from-transparent via-vivid-yellow-5 to-transparent top-0"></div>
            </div>
          )
        })}
      </div>
    </section>
  );
}
