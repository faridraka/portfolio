import ProjectComponent from "./projectComponent";

const Projects = () => {
  return (
    <div
      className="grid justify-center items-center md:grid-cols-3 sm:grid-cols-2 grid-cols-1 md:gap-8 gap-4 sm:px-10 px-4 md:py-10 py-8 sm:mx-0 mx-4"
    >
      <ProjectComponent/>
      <ProjectComponent/>
      <ProjectComponent/>
    </div>
  );
};

export default Projects;
