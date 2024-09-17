import Button from "../ui/button";
import Projects from "./projects";

const Project = () => {
  return (
    <section id="project" className="container my-28 flex flex-col justify-center items-center">
      <h1 className="text-center font-UrbanistExtraBold font-bold text-4xl bg-gradient-to-r from-third to-fourth bg-clip-text text-transparent saturate-200 ">
        Highlight Project
      </h1>
      <Projects />
      <Button whileHover={{ scale: 1.2}} whileTap={{ scale: 0.9 }} className="bg-fourth py-2 px-4 rounded-xl text-lg font-UrbanistExtraBold font-medium">View More</Button>
    </section>
  );
};

export default Project;
