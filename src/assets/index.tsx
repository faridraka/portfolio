import { IconBaseProps } from "react-icons";
import { AiFillProject } from "react-icons/ai";
import { BiSolidCertification } from "react-icons/bi";
import { FaLinkedin, FaTiktok } from "react-icons/fa";
import {
  FaBootstrap,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
  FaSquareGithub
} from "react-icons/fa6";
import { FcAbout } from "react-icons/fc";
import { GiSkills } from "react-icons/gi";
import { GrInstagram } from "react-icons/gr";
import { IoLogoCss3 } from "react-icons/io";
import { IoCall, IoHomeOutline, IoLogoFirebase } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiDrizzle,
  SiExpress,
  SiFramer,
  SiMongodb,
  SiNextdotjs,
  SiNuxtdotjs,
  SiPostgresql,
  SiPrisma,
  SiRedux,
  SiSequelize,
  SiSupabase,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandMysql, TbBrandReactNative } from "react-icons/tb";

// Image 
import fakeFoto from "./images/3d image.png"
import foto from "./images/foto.jpg"
import zuttoCourse from "./images/zuttoCourse.png"
import zuttoNime from "./images/zuttonime.png"
import weserve from "./images/weserve.png"
import codeSansHealth from "./images/codeSansHealth.png"

// File
import cv from "./FrontEnd.pdf"

import { cn } from "../libs/utils";

type iconProps = IconBaseProps & {
  className?: string;
};

export const Icon = {
  home: ({ className }: iconProps) => (
    <IoHomeOutline className={cn("", className)} />
  ),
  about: ({ className }: iconProps) => (
    <FcAbout className={cn("", className)} />
  ),
  project: ({ className }: iconProps) => (
    <AiFillProject className={cn("", className)} />
  ),
  skills: ({ className }: iconProps) => (
    <GiSkills className={cn("", className)} />
  ),
  certification: ({ className }: iconProps) => (
    <BiSolidCertification className={cn("", className)} />
  ),
  contact: ({ className }: iconProps) => (
    <IoCall className={cn("", className)} />
  ),
  download: ({ className }: iconProps) => (
    <MdOutlineFileDownload className={cn("", className)} />
  ),
  instagram: ({ className }: iconProps) => (
    <GrInstagram className={cn("", className)} />
  ),
  tiktok: ({ className }: iconProps) => (
    <FaTiktok className={cn("", className)} />
  ),
  linkedin: ({ className }: iconProps) => (
    <FaLinkedin className={cn("", className)} />
  ),
  github: ({ className }: iconProps) => (
    <FaSquareGithub className={cn("", className)} />
  ),
  html: ({ className }: iconProps) => (
    <FaHtml5 className={cn("text-orange-600/90 saturate-200", className)} />
  ),
  css: ({ className }: iconProps) => (
    <IoLogoCss3 className={cn("text-blue-600 saturate-200", className)} />
  ),
  javascript: ({ className }: iconProps) => (
    <FaJs className={cn("text-yellow-400 saturate-200", className)} />
  ),
  typescript: ({ className }: iconProps) => (
    <SiTypescript className={cn("text-blue-600 saturate-200", className)} />
  ),
  bootstrap: ({ className }: iconProps) => (
    <FaBootstrap className={cn("text-purple-600 saturate-200", className)} />
  ),
  tailwind: ({ className }: iconProps) => (
    <RiTailwindCssFill className={cn("text-sky-500 saturate-200", className)} />
  ),
  react: ({ className }: iconProps) => (
    <FaReact className={cn("text-blue-600 saturate-200", className)} />
  ),
  reactNative: ({ className }: iconProps) => <TbBrandReactNative className={cn("text-blue-600 saturate-200", className)} />,
  redux: ({ className }: iconProps) => (
    <SiRedux className={cn("text-purple-700 saturate-200", className)} />
  ),
  nextjs: ({ className }: iconProps) => (
    <SiNextdotjs className={cn("text-black saturate-200", className)} />
  ),
  vue: ({ className }: iconProps) => (
    <SiVuedotjs className={cn("text-green-600 saturate-200", className)} />
  ),
  nuxt: ({ className }: iconProps) => (
    <SiNuxtdotjs className={cn("text-green-500 saturate-200 ", className)} />
  ),
  nodejs: ({ className }: iconProps) => (
    <FaNodeJs className={cn("text-green-700 saturate-200", className)} />
  ),
  express: ({ className }: iconProps) => (
    <SiExpress className={cn("text-black saturate-200", className)} />
  ),
  mongodb: ({ className }: iconProps) => (
    <SiMongodb className={cn("text-green-700 saturate-200", className)} />
  ),
  mysql: ({ className }: iconProps) => (
    <TbBrandMysql className={cn("text-blue-700 saturate-200", className)} />
  ),
  postgresql: ({ className }: iconProps) => (
    <SiPostgresql className={cn("text-blue-800 saturate-200", className)} />
  ),
  supabase: ({ className }: iconProps) => (
    <SiSupabase className={cn("text-green-500 saturate-200", className)} />
  ),
  firebase: ({ className }: iconProps) => (
    <IoLogoFirebase className={cn("text-yellow-500 saturate-200", className)} />
  ),
  prisma: ({ className }: iconProps) => (
    <SiPrisma className={cn("text-blue-800 saturate-200", className)} />
  ),
  drizzle: ({ className }: iconProps) => (
    <SiDrizzle className={cn("text-yellow-300 saturate-200", className)} />
  ),
  sequalize: ({ className }: iconProps) => (
    <SiSequelize className={cn("text-sky-700 saturate-200", className)} />
  ),
  framer: ({ className }: iconProps) => (
    <SiFramer className={cn("text-black saturate-200", className)} />
  ),
};

export const Img = {
  foto,
  fakeFoto,
  zuttoCourse,
  zuttoNime,
  weserve,
  codeSansHealth
}

export const File = {
  cv
}