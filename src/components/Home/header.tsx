import Typed from "typed.js";
import Navbar from "../navbar";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Icon from "../../assets/icon";
import Button from "../ui/button";

const Header = () => {
  useEffect(() => {
    const typed = new Typed(".typed", {
      strings: [
        "FullStack Developer",
        "FrontEnd Developer",
        "BackEnd Developer",
      ],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
      backDelay: 500,
      cursorChar: "_",
    });
    return () => {
      typed.destroy();
    };
  });

  return (
    <header className="container text-secondary relative overflow-hidden">
      <Navbar />
      <section className="mx-auto flex flex-row justify-between gap-10 items-center px-20 py-16">
        <aside className="w-[60%] flex flex-col">
          <h1 className="text-5xl font-UrbanistBold font-extrabold bg-gradient-to-r from-third to-fourth bg-clip-text text-transparent saturate-200 drop-shadow-lg">
            Hello, I'm Farid Raka Pratama
          </h1>
          <h3 className="text-4xl my-5 font-normal">
            I'm a <span className="typed"></span>
          </h3>
          <p className="text-2xl font-UrbanistBold font-normal">
            I am a passionate developer with JavaScript, TypeScript and Python
            languages. Have expertise in the field of Web Developer with React
            JS and Vue JS
          </p>
          <Button
            whileHover={{
              scale: 1.1,
              transitionBehavior: "ease-out",
            }}
            whileTap={{ scale: 0.9, transitionBehavior: "ease-out" }}
            className="w-[250px] text-lg my-9 mx-2 font-UrbanistBold font-bold bg-third p-4 rounded-2xl "
            type="button"
          >
            <a
              href="/src/assets/CV.pdf"
              type="application/pdf"
              download={true}
              className="flex flex-row justify-center items-center gap-2"
            >
              <Icon.download className="w-6 h-6" /> Download CV
            </a>
          </Button>
        </aside>
        <aside className="w-[40%] relative overflow-hidden  ">
          <img
            src="/src/assets/image/3d image.png"
            alt=""
            className="w-[250px] mx-auto"
          />
          <img
            src="/src/assets/image/smoke.png"
            alt=""
            className="w-[400px] absolute top-10 right-3 -z-20 saturate-200 brightness-50 -hue-rotate-30 "
          />
          <motion.a
            href="https://www.instagram.com/frdrkaaa/"
            target="_blank"
            className="absolute bg-primary p-2 rounded-2xl"
            initial={{ top: 200, left: 200, rotate: 360 }}
            animate={{
              top: 100,
              left: 80,
              rotate: -20,
              transitionBehavior: "revert-layer",
              transition: { duration: 1.3 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon.instagram className="w-10 h-10  font-bold text-fourth " />
          </motion.a>
          <motion.a
            href="https://www.tiktok.com/@faridraka69"
            target="_blank"
            className="absolute bg-primary p-2 rounded-2xl"
            initial={{ top: 200, right: 200, rotate: -360 }}
            animate={{
              top: 120,
              right: 60,
              rotate: 20,
              transitionBehavior: "revert-layer",
              transition: { duration: 1.3 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon.tiktok className="w-10 h-10  font-bold text-third saturate-200 " />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/farid-raka-pratama-9bab89289/"
            target="_blank"
            className="absolute bg-secondary p-2 rounded-2xl"
            initial={{ bottom: 200, left: 200, rotate: -360 }}
            animate={{
              bottom: 110,
              left: 30,
              rotate: 20,
              transitionBehavior: "revert-layer",
              transition: { duration: 1.3 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon.github className="w-10 h-10  font-bold text-third saturate-200 " />
          </motion.a>
          <motion.a
            href="https://github.com/afhiya"
            target="_blank"
            className="absolute bg-secondary p-2 rounded-2xl"
            initial={{ bottom: 200, right: 200, rotate: 360 }}
            animate={{
              bottom: 90,
              right: 30,
              rotate: -20,
              transitionBehavior: "revert-layer",
              transition: { duration: 1.3 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon.linkedin className="w-10 h-10  font-bold text-fourth " />
          </motion.a>
        </aside>
      </section>
      <div className="w-80 h-56 bg-fourth rounded-full absolute -top-64 -z-40 saturate-200 left-1/4 blur-[160px]"></div>
      <h1 className="text-[300px] text-secondary opacity-5 blur-lg absolute font-UrbanistBold font-black top-[10%] right-[20%] -z-50">
        Zutto
      </h1>
    </header>
  );
};

export default Header;
