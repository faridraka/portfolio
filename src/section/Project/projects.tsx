import ProjectComponent from "./projectComponent";

const Projects = () => {
  return (
    <div
      className="grid grid-cols-3 gap-8 px-20 py-10"
    >
      <ProjectComponent/>
      <ProjectComponent/>
      <ProjectComponent/>
    </div>
  );
};

export default Projects;
