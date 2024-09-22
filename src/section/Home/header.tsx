import { useEffect } from "react";
import Typed from "typed.js";
import Icon from "../../assets/icon";
import Button from "../../components/ui/button";
import SparklesText from "../../components/magicui/sparkles-text";
import BoxReveal from "../../components/magicui/box-reveal";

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
    <header className="container text-secondary">
      <section className="flex flex-col gap-4 justify-center items-center mx-16 px-20 pt-10 mb-10 ">
        <img
          src="/src/assets/image/foto.jpg"
          alt=""
          className="w-56 h-56 object-cover rounded-full"
        />
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <SparklesText
            text="Hello, I'm Farid Raka Pratama"
            className="text-5xl"
          />
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <h3 className="text-4xl font-normal">
            I'm a <span className="typed"></span>
          </h3>
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <p className="w-[600px] text-2xl font-UrbanistBold font-normal">
            I am a passionate developer with JavaScript, TypeScript and Python
            languages. Have expertise in the field of Web Developer with React
            JS and Vue JS
          </p>
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <Button
            className="w-52 text-lg my-8 mx-4 font-UrbanistExtraBold font-bold bg-third py-4 px-2 rounded-2xl "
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
        </BoxReveal>
      </section>
      <div className="w-80 h-56 bg-fourth rounded-full absolute -top-64 -z-40 saturate-200 left-1/4 blur-[160px]"></div>
      <h1 className="text-[300px] text-secondary opacity-5 blur-lg absolute font-UrbanistBold font-black top-[10%] right-[20%] -z-50">
        Zutto
      </h1>
    </header>
  );
};

export default Header;
