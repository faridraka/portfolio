import Image from "next/image";
import SectionTitle from "./global/SectionTitle";

export default function AboutSection() {
  return (
    <section
      className="w-auto h-auto flex flex-col md:flex-row justify-around items-center gap-10 md:gap-20 mt-40"
      id="about"
    >
      <div className="w-full flex flex-col gap-4 order-1 md:order-0">
        <h4 className="text-xl text-rich-black-9 font-semibold">WHO I AM?</h4>
        <p className="text-base md:text-lg leading-6 md:leading-7">
          I am Farid Raka Pratama, a Computer Science student with a strong
          foundation in problem-solving and system thinking. I focus on web and
          application development, with a growing skill set in React, React
          Native, and Flutter, alongside full stack exploration. I am motivated
          to continuously improve my skills, write clean code, and build
          impactful digital solutions.
        </p>
      </div>
      <div className="w-3/4 flex flex-row justify-center gap-0">
        <Image
          src={"https://placehold.co/1600x2000.png"}
          width={250}
          height={250}
          alt="Image"
          className="object-cover size-52 md:size-62"
        />
      </div>
    </section>
  );
}
