import { motion } from "framer-motion";
import { memo } from "react";
const About = () => {
  return (
    <motion.section
      whileInView={{
        top: 0,
        transition: { duration: 1 },
        transitionBehavior: "revert",
      }}
      style={{ top: 40 }}
      className="w-[700px] my-4 mx-auto bg-fiveth/10 px-8 py-4 border border-secondary rounded-lg relative "
    >
      <h2 className="w-60 mx-auto text-4xl text-center font-UrbanistExtraBold font-bold bg-gradient-to-r from-third to-fourth bg-clip-text text-transparent saturate-200">
        About Me
      </h2>
      <p className=" p-4 font-UrbanistThin text-secondary/90 font-medium text-xl">
        Graduated from Vocational School in Network and Computer Engineering
        with a score of 84.50, possessing a strong interest in web development
        as a FullStack Developer. Proficient in JavaScript, TypeScript, SQL,
        HTML, and CSS. Equipped with a solid foundation in problem-solving
        skills, attention to detail in coding, and teamwork abilities, honed
        through various projects. I aim to leverage this mindset and expertise
        to excel in the field of web development.
      </p>
    </motion.section>
  );
};

export default memo(About)
