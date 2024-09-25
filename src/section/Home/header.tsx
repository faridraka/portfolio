import { useEffect } from "react";
import Typed from "typed.js";
import { Icon, Img } from "../../assets";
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
    <header className="container text-secondary mx-auto">
      <section className="w-full flex flex-col gap-4 justify-center items-center pt-10 mb-10 ">
        <img
          src={Img.foto}
          alt=""
          className="md:w-56 md:h-56 sm:w-48 sm:h-48 w-40 h-40 object-cover rounded-full"
        />
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <SparklesText
            text="Hello, I'm Farid Raka Pratama"
            className="md:text-5xl sm:text-4xl text-2xl"
          />
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <h3 className="md:text-4xl sm:text-3xl text-xl font-normal">
            I'm a <span className="typed"></span>
          </h3>
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <p className="md:w-[600px] sm:w-[500px] w-[340px] md:text-2xl sm:text-xl text-base font-UrbanistBold font-normal">
            I am a passionate developer with JavaScript, TypeScript and Python
            languages. Have expertise in the field of Web Developer with React
            JS and Vue JS
          </p>
        </BoxReveal>
        <BoxReveal boxColor={"#4E2DB2"} duration={0.5}>
          <Button
            className="md:w-52 sm:w-44 w-36 md:text-lg sm:text-base text-sm md:my-8 sm:my-4 my-2 mx-4 font-UrbanistExtraBold font-bold bg-third sm:py-4 sm:px-2 py-3 px-2 rounded-2xl "
            type="button"
          >
            <a
              href="/src/assets/CV.pdf"
              type="application/pdf"
              download={true}
              className="flex flex-row justify-center items-center gap-2"
            >
              <Icon.download className="sm:size-6 size-5" /> Download CV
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
