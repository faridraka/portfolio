import { skills } from "@/data/skills";
import SectionTitle from "./global/SectionTitle";

export default function SkillSection() {
  return (
    <section className="mt-20 w-full">
      <SectionTitle label={"MY SKILLS"} />
      <div className="grid grid-cols-6 justify-items-center items-stretch gap-4 mt-10">
        {skills.map(({ name, icon: Icon, color }, index) => {
          return(
            <div key={index} className="w-full flex flex-col justify-center items-center gap-2 bg-rich-black-1 hover:bg-rich-black-4 p-6 hover:scale-[1.1] rounded-lg border border-rich-black-6 transition-all duration-300 ease-out relative overflow-hidden">
              <Icon className={`size-12 ${color}`} />
              <h5 className="text-md font-medium">{name}</h5>

              <div className="w-2/3 h-px absolute bg-linear-60 from-transparent via-vivid-yellow-5 to-transparent top-0"></div>
            </div>
          )
        })}
      </div>
    </section>
  );
}
