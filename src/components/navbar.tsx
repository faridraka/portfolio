import { Icon } from "../assets";
import { Dock, DockIcon } from "./magicui/dock";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

type NavbarProps = {
  name: string;
  link: string;
  icon: React.ReactNode;
};

const Navbar = () => {
  const navbarData: NavbarProps[] = [
    {
      name: "Home",
      link: "#",
      icon: <Icon.home className="size-8 text-primary" />,
    },
    {
      name: "Skills",
      link: "#skills",
      icon: <Icon.skills className="size-8 text-primary" />,
    },
    {
      name: "About",
      link: "#about",
      icon: <Icon.about className="size-8 brightness-50 saturate-0" />,
    },
    {
      name: "Project",
      link: "#project",
      icon: <Icon.project className="size-8 text-primary" />,
    },
    {
      name: "Certification",
      link: "#certification",
      icon: <Icon.certification className="size-8 text-primary" />,
    },
    {
      name: "Contact",
      link: "#contact",
      icon: <Icon.contact className="size-8 text-primary" />,
    },
  ];

  return (
    <>
      <TooltipProvider>
        <Dock direction="top" className="sticky top-1 z-50">
          {navbarData.map((item) => (
            <DockIcon key={item.name}>
              <Tooltip key={item.name}>
                <TooltipTrigger asChild>
                  <a
                    href={item.link}
                    className="hover:bg-primary/10 hover:text-secondary p-2 rounded-full"
                  >
                    {item.icon}
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-md font-bold">{item.name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </>
  );
};

export default Navbar;
