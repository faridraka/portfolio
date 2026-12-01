export interface Skill {
  name: string;
  icon: string;
  brand: string;
  brandDark?: string;
}

export const skills: Skill[] = [
  {
    name: "HTML",
    icon: "i-simple-icons-html5",
    brand: "#E34F26",
  },
  {
    name: "CSS",
    icon: "i-simple-icons-css3",
    brand: "#1572B6",
  },
  {
    name: "Tailwind CSS",
    icon: "i-simple-icons-tailwindcss",
    brand: "#06B6D4",
  },
  {
    name: "React",
    icon: "i-simple-icons-react",
    brand: "#087EA4",
    brandDark: "#61DAFB",
  },
  {
    name: "Vue",
    icon: "i-simple-icons-vuedotjs",
    brand: "#42B883",
  },
  {
    name: "Next.js",
    icon: "i-simple-icons-nextdotjs",
    brand: "#000000",
    brandDark: "#FFFFFF",
  },
  {
    name: "Nuxt",
    icon: "i-simple-icons-nuxt",
    brand: "#00A56F",
    brandDark: "#00DC82",
  },
  {
    name: "Docker",
    icon: "i-simple-icons-docker",
    brand: "#2496ED",
  },
];
