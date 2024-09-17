import { motion } from "framer-motion";
import { memo, useId, useState } from "react";
import { BorderBeam } from "../magicui/border-beam";
import Button from "../ui/button";
const ProjectComponent = () => {
  const [hover, setHover] = useState(false);
  const [layoutHover, setLayoutHover] = useState(false);
  const id = useId();

  return (
    <motion.div
      id={id}
      layout
      onHoverStart={() => setLayoutHover(true)}
      onHoverEnd={() => setLayoutHover(false)}
      initial={{ opacity: 0, top: 0 }}
      whileInView={{
        opacity: 1,
        top: 10,
        transitionBehavior: "ease-out",
        transition: { duration: 1 },
      }}
      className="w-full h-auto bg-fiveth px-4 py-3 rounded-md relative"
    >
      {layoutHover && (
        <BorderBeam
          borderWidth={2}
          size={300}
          duration={2}
          colorFrom="#B21212"
          colorTo="#4E2DB2"
        />
      )}
      <motion.div
        layout
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        className="relative overflow-hidden"
      >
        <motion.img
          className="w-full h-48 object-cover rounded transition-all"
          src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-1.2.1&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
          animate={{
            scale: hover ? 1.1 : 1,
            filter: hover ? "blur(5px)" : "blur(0)",
            transition: { duration: 0.5 },
            transitionBehavior: "smooth",
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/2 translate-x-1/2 flex flex-row gap-10 justify-between items-center"
          animate={{
            bottom: !hover ? "-100%" : "100%",
            opacity: hover ? 1 : 0,
            transition: { duration: 1 },
            transitionBehavior: "allow-discrete",
          }}
        >
          <Button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-fourth py-2 px-4 rounded-xl text-base font-UrbanistExtraBold font-medium"
          >
            <a href="">Live</a>
          </Button>
          <Button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-third py-2 px-4 rounded-xl text-base font-UrbanistExtraBold font-medium"
          >
            <a href="">Demo</a>
          </Button>
          <Button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-third to-fourth py-2 px-4 rounded-xl text-base font-UrbanistExtraBold font-medium"
          >
            <a href="">Desain</a>
          </Button>
        </motion.div>
      </motion.div>
      <h1 className="text-xl font-extrabold font-UrbanistExtraBold mt-2">
        Name Project
      </h1>
      <motion.h2
        className="text-base font-UrbanistThin font-medium absolute top-5 right-5 bg-third py-1 px-2 rounded-sm transition-all"
        initial={{ opacity: 0 }}
        animate={{
          opacity: !hover ? 1 : 0,
          transitionBehavior: "allow-discrete",
        }}
      >
        Type Project
      </motion.h2>
      <p className="max-h-24 overflow-y-auto text-base font-UrbanistThin font-medium my-2">
        Description Project Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Ratione corrupti, ullam necessitatibus autem rerum sint iste
        voluptates veritatis dicta tempore, animi architecto est nulla! Aliquam
        consequuntur cumque repellendus tenetur atque?
      </p>
      <div className="w-6 h-6 p-2 rounded-md bg-fourth"></div>
    </motion.div>
  );
};

export default memo(ProjectComponent);
