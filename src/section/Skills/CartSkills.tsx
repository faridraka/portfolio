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
      whileHover={{ scale: 1.1, backgroundColor: "#080C2E" }}
      animate={{
        transition: { duration: 10.5 },
        transitionBehavior: "smooth",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`w-44 h-28 border-2 ${!hover ? "border-primary" : "border-transparent"} rounded-2xl flex flex-col justify-center items-center relative overflow-hidden`}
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
          filter: !hover ? "brightness(0)" : "brightness(1)",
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
        className="font-UrbanistExtraBold font-bold text-2xl text-secondary"
      >
        {title}
      </motion.h1>
      <motion.div animate={{bottom: !hover ? "-60%" : "30%",transition:{duration:0.7},transitionBehavior:"smooth",position:"absolute"}} className="h-8 w-6 bg-secondary rounded-full rotate-45 blur-xl -z-30"></motion.div>
    </motion.div>
  );
};

export default CartSkills;
