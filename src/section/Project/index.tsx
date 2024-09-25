import SparklesText from "../../components/magicui/sparkles-text";
import Button from "../../components/ui/button";
import Projects from "./projects";

const Project = () => {
  return (
    <section
      id="project"
      className="container mx-auto md:my-28 sm:my-24 my-20 flex flex-col justify-center items-center"
    >
      <SparklesText text="Highlight Projects" className="md:text-4xl sm:text-3xl text-2xl" />
      <Projects />
      <Button className="bg-fourth py-2 px-4 rounded-xl md:text-base text-sm font-UrbanistThin font-medium">
        View More
      </Button>
    </section>
  );
};

export default Project;
