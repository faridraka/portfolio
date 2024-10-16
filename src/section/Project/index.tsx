import SparklesText from "../../components/magicui/sparkles-text";
import Button from "../../components/ui/button";
import Projects from "./projects";
import { dataProject, DataProjectProps } from "./data";
import { useEffect, useState } from "react";

const Project = () => {
  const [data, setData] = useState<DataProjectProps[]>()
  const [view, setView] = useState<number>(3)
  const getData = () => {
    const sliceData = dataProject.slice(0,view)
    setData(sliceData)
  }

  console.log(data?.length, view)
  useEffect(() => {
    getData()
  },[view])

  return (
    <section
      id="project"
      className="container mx-auto md:my-28 sm:my-24 my-20 flex flex-col justify-center items-center"
    >
      <SparklesText text="Highlight Projects" className="md:text-4xl sm:text-3xl text-2xl" />
      <Projects data={data} />
      {data?.length == view &&
      <Button className="bg-fourth py-2 px-4 rounded-xl md:text-base text-sm font-UrbanistThin font-medium" onClick={() => setView(view + 3)}>
        View More
      </Button>
      }
    </section>
  );
};

export default Project;
