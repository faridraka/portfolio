import { motion } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Icon } from "../assets";

const Footer = () => {
  const socialData = [
    {
      name: "Github",
      link: "https://github.com/afhiya",
      icon: <Icon.github className="sm:size-6 size-5" />,
    },
    {
      name: "LinKedIn",
      link: "https://www.linkedin.com/in/farid-raka-pratama-9bab89289/",
      icon: <Icon.linkedin className="sm:size-6 size-5" />,
    },
    {
      name: "Instagram",
      link: "https://www.instagram.com/frdrkaaa/",
      icon: <Icon.instagram className="sm:size-6 size-5" />,
    },
    {
      name: "Tiktok",
      link: "https://www.tiktok.com/@faridraka69",
      icon: <Icon.tiktok className="sm:size-6 size-5" />
    },
  ];
  return (
    <footer className="bg-fiveth md:py-4 py-3 md:mx-20 sm:mx-16 mx-10 rounded-t-md">
      <div className="container mx-auto text-center">
        <p className="sm:mb-4 mb-3 md:text-lg sm:text-base text-sm text-secondary font-normal font-UrbanistThin">
          &copy; 2024 Farid Raka Pratama. All rights reserved.
        </p>
        <div className="flex justify-center items-center sm:gap-8 gap-4">
          <TooltipProvider>
            {socialData.map((item,index )=> {
              return(
                <SocialMedia link={item.link} name={item.name} key={index}>
                  {item.icon}
                </SocialMedia>
              )
            })}
          </TooltipProvider>
        </div>
      </div>
    </footer>
  );
}

const SocialMedia = ({
  children,
  link,
  name
}:{
  children: React.ReactNode;
  link: string;
  name: string
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.a
          href={link}
          target="_blank"
          className=""
          whileHover={{
            filter: "brightness(2)",
            scale: 1.2,
            transition: { duration: 0.5 },
            transitionBehavior: "ease-out",
            color: "#f5f5f5",
          }}
          whileTap={{
            scale: 0.9,
            transition: { duration: 0.5 },
            transitionBehavior: "ease-out",
          }}
        >
          {children}
        </motion.a>
      </TooltipTrigger>
      <TooltipContent className="text-sm font-UrbanistThin px-2 py-1">
        {name}
      </TooltipContent>
    </Tooltip>
  );
};

export default Footer