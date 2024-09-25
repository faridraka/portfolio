import { motion } from "framer-motion";
import { memo } from "react";
import SparklesText from "../../components/magicui/sparkles-text";
const About = () => {
  return (
    <motion.section
    id="about"
      whileInView={{
        top: 0,
        transition: { duration: 1, },
        transitionBehavior: "ease-out",
      }}
      style={{ top: 50 }}
      className="md:w-[700px] sm:w-[600px] w-[340px] my-4 mx-auto bg-fiveth/10 md:px-8 sm:px-6 px-4 py-4 border border-secondary rounded-lg relative"
    >
      <SparklesText text="About Me" className="md:text-4xl sm:text-3xl text-xl" />
      <p className="md:p-4 sm:p-3 p-2 font-UrbanistThin text-secondary/90 font-medium md:text-xl sm:text-lg text-sm">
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

export default memo(About);
