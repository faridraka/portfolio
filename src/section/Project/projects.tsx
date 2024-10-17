import { DataProjectProps } from "./data";
import ProjectComponent from "./projectComponent";

const Projects = ({data}: {data: DataProjectProps[] | undefined}) => {
  return (
    <div className="grid justify-center items-center md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 md:py-10 py-8 sm:mx-20 mx-4">
      {data?.map((value,index) => {
        return <ProjectComponent data={value} key={index} />;
      })}
    </div>
  );
};

export default Projects;
