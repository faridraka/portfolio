import SparklesText from "../../components/magicui/sparkles-text";
import Button from "../../components/ui/button";
import Projects from "./projects";

const Project = () => {
  return (
    <section
      id="project"
      className="container my-28 flex flex-col justify-center items-center"
    >
      <SparklesText text="Highlight Projects" className="text-4xl" />
      <Projects />
      <Button className="bg-fourth py-2 px-4 rounded-xl text-lg font-UrbanistExtraBold font-medium">
        View More
      </Button>
    </section>
  );
};

export default Project;
