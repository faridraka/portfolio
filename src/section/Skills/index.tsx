import Icon from "../../assets/icon";
import Marquee from "../../components/magicui/marquee";
import CartSkills from "./CartSkills";

const Skills = () => {
  const skills = [
    {
      name: "HTML",
      icon: <Icon.html className="size-12" />,
    },
    {
      name: "CSS",
      icon: <Icon.css className="size-12" />,
    },
    {
      name: "JavaScript",
      icon: <Icon.javascript className="size-12" />,
    },
    {
      name: "TypeScript",
      icon: <Icon.typescript className="size-12" />,
    },
    {
      name: "Bootstrap",
      icon: <Icon.bootstrap className="size-12" />,
    },
    {
      name: "Tailwind",
      icon: <Icon.tailwind className="size-12" />,
    },
    {
      name: "React",
      icon: <Icon.react className="size-12" />,
    },
    {
      name: "Next",
      icon: <Icon.nextjs className="size-12" />,
    },
    {
      name: "Redux",
      icon: <Icon.redux className="size-12" />,
    },
    {
      name: "Vue",
      icon: <Icon.vue className="size-12" />,
    },
    {
      name: "Nuxt",
      icon: <Icon.nuxt className="size-12" />,
    },
    {
      name: "Node JS",
      icon: <Icon.nodejs className="size-12" />,
    },
    {
      name: "Express",
      icon: <Icon.express className="size-12" />,
    },{
      name: "MongoDB",
      icon: <Icon.mongodb className="size-12" />,
    },{
      name: "MySQL",
      icon: <Icon.mysql className="size-12" />,
    },{
      name: "PostgreSQL",
      icon: <Icon.postgresql className="size-12" />,
    },{
      name: "Supabase",
      icon: <Icon.supabase className="size-12" />,
    },{
      name: "Firebase",
      icon: <Icon.firebase className="size-12" />,
    },{
      name: "Prisma",
      icon: <Icon.prisma className="size-12" />,
    },{
      name: "Drizzle",
      icon: <Icon.drizzle className="size-12" />,
    },{
      name: "Sequalize",
      icon: <Icon.sequalize className="size-12" />,
    },{
      name: "Framer",
      icon: <Icon.framer className="size-12" />,
    }
  ];
  return (
    <section className="bg-fiveth py-10 px-16">
      <h1 className="text-center font-UrbanistExtraBold font-bold text-4xl text-black">
        My Skills
      </h1>
      <div className="mx-16 my-8">
        <Marquee pauseOnHover className="[--duration:20s] w-full">
          {skills.slice(0,11).map((skill,index) => (
            <CartSkills key={index} icon={skill.icon} title={skill.name} />
          ))}
        </Marquee>
        <Marquee pauseOnHover reverse className="[--duration:20s] w-full">
          {skills.slice(11,skills.length).map((skill,index) => (
            <CartSkills key={index} icon={skill.icon} title={skill.name} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Skills;
