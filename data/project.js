import { BiLogoMongodb, BiLogoNodejs } from "react-icons/bi";
import { SiExpress, SiMongoose, SiSwagger } from "react-icons/si";

const { FaReact } = require("react-icons/fa");

export const projects = [
  {
    title: "Subscription Tracker",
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
