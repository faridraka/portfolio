import { BiLogoMongodb, BiLogoNodejs } from "react-icons/bi";
import { SiAppwrite, SiExpress, SiMongoose, SiSwagger } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

export const projects = [
  {
    title: "MovieFlix App",
    demo: "https://github.com/faridraka/movieflix-app",
    descritpion:
      "MovieFlix is a movie discovery application that lets users explore and search movies through a clean and intuitive interface, featuring movie cards and trending cards to highlight popular content. The app provides consistent movie card layouts for search results and includes detailed movie pages with essential information and embedded trailers for quick previews.",
    image: "",
    techs: [
      {
        name: "React Native",
        icon: TbBrandReactNative,
        color: "text-sky-500",
      },
      {
        name: "Appwrite",
        icon: SiAppwrite,
        color: "text-pink-600",
      }
    ],
  },
  {
    title: "Subscription Tracker API",
    demo: "https://github.com/faridraka/subscription-tracker",
    descritpion:
      "I just added a new backend project to my portfolio: a Subscription Management System API designed to handle secure authentication, automated workflows, and efficient subscription operations. This project is part of my journey to strengthen my backend engineering skills and build production-level systems.",
    image: "/assets/subscription-tracker.png",
    techs: [
      {
        name: "Node.js",
        icon: BiLogoNodejs,
        color: "text-green-600",
      },
      {
        name: "Express",
        icon: SiExpress,
        color: "text-gray-600",
      },
      {
        name: "MongoDB",
        icon: BiLogoMongodb,
        color: "text-green-500",
      },
      {
        name: "Mongoose",
        icon: SiMongoose,
        color: "text-blue-600",
      },
      {
        name: "Swagger",
        icon: SiSwagger,
        color: "text-green-600",
      },
    ],
  },
];
