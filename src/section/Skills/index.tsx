import { Icon } from "../../assets";
import Marquee from "../../components/magicui/marquee";
import SparklesText from "../../components/magicui/sparkles-text";
import CartSkills from "./CartSkills";

const Skills = () => {
  const skills = [
    {
      name: "HTML",
      icon: <Icon.html className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "CSS",
      icon: <Icon.css className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "JavaScript",
      icon: <Icon.javascript className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "TypeScript",
      icon: <Icon.typescript className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Bootstrap",
      icon: <Icon.bootstrap className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Tailwind",
      icon: <Icon.tailwind className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "React",
      icon: <Icon.react className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "React Native",
      icon: <Icon.reactNative className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Next",
      icon: <Icon.nextjs className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Redux",
      icon: <Icon.redux className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Vue",
      icon: <Icon.vue className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Nuxt",
      icon: <Icon.nuxt className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Node JS",
      icon: <Icon.nodejs className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Express",
      icon: <Icon.express className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "MongoDB",
      icon: <Icon.mongodb className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "MySQL",
      icon: <Icon.mysql className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "PostgreSQL",
      icon: <Icon.postgresql className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Supabase",
      icon: <Icon.supabase className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Firebase",
      icon: <Icon.firebase className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Prisma",
      icon: <Icon.prisma className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Drizzle",
      icon: <Icon.drizzle className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Sequalize",
      icon: <Icon.sequalize className="md:size-10 sm:size-8 size-6" />,
    },
    {
      name: "Framer",
      icon: <Icon.framer className="md:size-10 sm:size-8 size-6" />,
    },
  ];
  return (
    <section id="skills" className="md:py-10 sm:py-8 py-6 md:px-16 sm:px-8">
      <SparklesText text="My Skills" className="md:text-4xl sm:text-3xl text-2xl" />
      <div className="md:mx-16 sm:mx-10 mx-8 md:my-6 sm:my-4 my-2">
        <Marquee pauseOnHover className="[--duration:20s] w-full">
          {skills.slice(0, 11).map((skill, index) => (
            <CartSkills key={index} icon={skill.icon} title={skill.name} />
          ))}
        </Marquee>
        <Marquee pauseOnHover reverse className="[--duration:20s] w-full">
          {skills.slice(11, skills.length).map((skill, index) => (
            <CartSkills key={index} icon={skill.icon} title={skill.name} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Skills;
