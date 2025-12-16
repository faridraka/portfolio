import Image from "next/image";
import SectionTitle from "./global/SectionTitle";

export default function AboutSection() {
  return (
    <section className="w-auto h-auto flex flex-col md:flex-row justify-around items-center gap-10 md:gap-20 mt-40">
      <div className="w-full flex flex-col gap-4 order-1 md:order-0">
        <h4 className="text-xl text-rich-black-9 font-semibold">WHO I AM?</h4>
        <p className="text-base md:text-lg leading-6 md:leading-7">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut et doloremque tempora est fugiat vel ab enim quas, in quidem, minima quod labore debitis velit nisi dolore. Modi dicta recusandae, rerum laudantium eveniet iusto vero provident natus asperiores aperiam adipisci vitae voluptate cupiditate minus. Animi ut magnam temporibus voluptas assumenda.</p>
      </div>
      <div className="w-3/4 flex flex-row justify-center gap-0">
        <Image src={'https://placehold.co/1600x2000.png'} width={250} height={250} alt="Image" className="object-cover size-52 md:size-full" /> 
      </div>
    </section>
  );
}
