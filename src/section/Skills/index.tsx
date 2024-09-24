import { Icon } from "../../assets";
import Marquee from "../../components/magicui/marquee";
import SparklesText from "../../components/magicui/sparkles-text";
import CartSkills from "./CartSkills";

const Skills = () => {
  const skills = [
    {
      name: "HTML",
      icon: <Icon.html className="size-10" />,
    },
    {
      name: "CSS",
      icon: <Icon.css className="size-10" />,
    },
    {
      name: "JavaScript",
      icon: <Icon.javascript className="size-10" />,
    },
    {
      name: "TypeScript",
      icon: <Icon.typescript className="size-10" />,
    },
    {
      name: "Bootstrap",
      icon: <Icon.bootstrap className="size-10" />,
    },
    {
      name: "Tailwind",
      icon: <Icon.tailwind className="size-10" />,
    },
    {
      name: "React",
      icon: <Icon.react className="size-10" />,
    },
    {
      name: "React Native",
      icon: <Icon.reactNative className="size-10" />,
    },
    {
      name: "Next",
      icon: <Icon.nextjs className="size-10" />,
    },
    {
      name: "Redux",
      icon: <Icon.redux className="size-10" />,
    },
    {
      name: "Vue",
      icon: <Icon.vue className="size-10" />,
    },
    {
      name: "Nuxt",
      icon: <Icon.nuxt className="size-10" />,
    },
    {
      name: "Node JS",
      icon: <Icon.nodejs className="size-10" />,
    },
    {
      name: "Express",
      icon: <Icon.express className="size-10" />,
    },
    {
      name: "MongoDB",
      icon: <Icon.mongodb className="size-10" />,
    },
    {
      name: "MySQL",
      icon: <Icon.mysql className="size-10" />,
    },
    {
      name: "PostgreSQL",
      icon: <Icon.postgresql className="size-10" />,
    },
    {
      name: "Supabase",
      icon: <Icon.supabase className="size-10" />,
    },
    {
      name: "Firebase",
      icon: <Icon.firebase className="size-10" />,
    },
    {
      name: "Prisma",
      icon: <Icon.prisma className="size-10" />,
    },
    {
      name: "Drizzle",
      icon: <Icon.drizzle className="size-10" />,
    },
    {
      name: "Sequalize",
      icon: <Icon.sequalize className="size-10" />,
    },
    {
      name: "Framer",
      icon: <Icon.framer className="size-10" />,
    },
  ];
  return (
    <section className="py-10 px-16">
      <SparklesText text="My Skills" className="text-4xl" />
      <div className="mx-16 my-6">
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
