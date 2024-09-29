import { useState } from "react";
import { motion } from "framer-motion";
import { BorderBeam } from "../../components/magicui/border-beam";

type CartSkillsProps = {
  icon: JSX.Element;
  title: string;
};

const CartSkills = ({ icon, title }: CartSkillsProps) => {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.1 }}
      animate={{
        transition: { duration: 10.5 },
        transitionBehavior: "smooth",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`md:w-44 sm:w-36 w-28 md:h-28 sm:h-24 h-20 border-2 ${
        !hover ? "border-primary" : "border-transparent"
      } rounded-2xl flex flex-col justify-center items-center relative overflow-hidden`}
    >
      {hover && (
        <BorderBeam
          size={150}
          duration={1.5}
          colorFrom="#B21212"
          colorTo="#4E2DB2"
        />
      )}
      <motion.div
        animate={{
          top: !hover ? "30%" : "10%",
          scale: hover ? 0.8 : 1,
          display: "block",
          transition: { duration: 0.6 },
          transitionBehavior: "smooth",
          position: "absolute",
        }}
      >
        {icon}
      </motion.div>
      <motion.h1
        animate={{
          opacity: hover ? 1 : 0,
          bottom: !hover ? "-20%" : "18%",
          transition: { duration: 0.7 },
          transitionBehavior: "smooth",
          position: "absolute",
        }}
        className="font-UrbanistExtraBold font-bold md:text-xl sm:text-lg text-sm text-secondary"
      >
        {title}
      </motion.h1>
      <div className="absolute top-1/3 right-1/2 translate-x-1/2 size-4 bg-third blur-lg"></div>
    </motion.div>
  );
};

export default CartSkills;
