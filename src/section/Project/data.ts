// import { Icon } from "./../../assets/index";
import { Img } from "../../assets";

export interface DataProjectProps {
  title: string;
  description: string;
  type: string;
  image: string;
  url: {
    live?: string;
    demo?: string;
    desain?: string;
  };
  tech: Array<string>;
}

export const dataProject: DataProjectProps[] = [
  {
    title: "CodeSans Health",
    description:
      "CodeSans Health is a website that provides online consultation services in the health sector which aims to make it easier for users to find out about their health problems more easily.",
    type: "FrontEnd",
    image: Img.codeSansHealth,
    url: {
      live: "https://codesans.vercel.app",
      demo: "https://github.com/josapratama/CodeSans",
      desain:
        "https://www.figma.com/design/94VUKINwv1kbqqxxGzB8Kp/Doctors-Theme-figma-Design-(Community)?t=7LwhKxZjoEvAYnoA-0",
    },
    tech: ["React", "TypeScript", "Redux", "Tailwind", "AOS"],
  },
  {
    title: "Weserve",
    description:
      "Weserve is a website landing page that offers services in the field of technology, such as anti-DDOS, AI automation and several other services",
    type: "FrontEnd",
    image: Img.weserve,
    url: {
      live: "https://weservee.netlify.app",
      demo: "https://github.com/afhiya/weserve",
      desain:
        "https://www.figma.com/design/CUN4aqBxTy3isQT0iy00o5/WeServe-Hosting-Provider-Website-Design?m=auto&t=zMu8AlEfDHjXc00q-6",
    },
    tech: ["React", "TypeScript", "Tailwind", "Swiper"],
  },
  {
    title: "ZuttoNime",
    description:
      "ZuttoNime is a free online anime streaming website without any fees, has a video quality display that is very pleasing to the eye",
    type: "FullStack",
    image: Img.zuttoNime,
    url: {
      live: "https://zuttonime.vercel.app",
      demo: "https://github.com/afhiya/ZuttoNime",
      desain: "",
    },
    tech: ["NextJS", "Tailwind", "PostgreSQL", "Prisma"],
  },
  {
    title: "Zutto Course",
    description:
      "Zutto course is an online course platform intended for beginners who want to pioneer in a new field with updated material and following developments in that field.",
    type: "FrontEnd",
    image: Img.zuttoCourse,
    url: {
      live: "https://zutto-course.netlify.app",
      demo: "",
      desain: "",
    },
    tech: ["React", "Bootstrap", "AOS"],
  },
];
