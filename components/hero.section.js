"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Typed from "typed.js";
import CodeBlock from "./global/codeblock";
import Button from "./global/Button";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { RiContactsFill } from "react-icons/ri";
import { IoMdDownload } from "react-icons/io";

export default function HeroSection() {
  return (
    <section className="flex justify-center items-start gap-16 mt-16">
      <Content />
      <TerminalCoderCard />
    </section>
  );
}

const Content = () => {
  const el = useRef(null);
  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "FullStack Developer",
        "FrontEnd Developer",
        "BackEnd Developer",
      ],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
      backDelay: 500,
    });
    return () => {
      typed.destroy();
    };
  },[])
  return (
    <div className="w-full flex flex-col gap-8 mt-16 pr-20">
      <div className="text-4xl leading-10 font-bold">
        <h1>Hello,</h1>
        <p>
          This is <span className="text-rich-black-8">Farid Raka Pratama</span>.
          I am an Computer Science student with experience in{" "}
          <span className="text-vivid-yellow-6" ref={el}> </span>.
        </p>
      </div>
      <div className="flex flex-row items-center gap-4">
        <Link href="https://github.com/faridraka" target="_blank">
          <FaGithub
            weight="fill"
            size={32}
            className="text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </Link>
        <Link href="https://linkedin.com/in/faridraka" target="_blank">
          <FaLinkedin
            weight="fill"
            size={32}
            className="text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </Link>
        <Link href="https://www.instagram.com/frdrkaa05/" target="_blank">
          <FaInstagram
            weight="fill"
            size={32}
            className="text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </Link>
      </div>
      <div className="flex flex-row gap-4">
        <Button icon={RiContactsFill} iconPosition="right" variant="outline">
          CONTACT ME
        </Button>
        <Button icon={IoMdDownload} iconPosition="right">
          GET RESUME
        </Button>
      </div>
    </div>
  );
};

const TerminalCoderCard = () => {
  const code = 
`  const coder: Coder = {
  name: "Farid Raka Pratama",
  skills: [
    "Javascript", "Typescript", "Go", "React.js", "Next.js",
    "Node.js", "NestJS", "Laravel", "PostgreSQL", "MySQL",
    "MongoDB", "Redis", "Docker", "Linux",
  ],
  hardWorker: true,
  quickLearner: true,
  problemSolver: true,
};`;

  return (
    <div className="w-full mt-10 bg-rich-black-1 rounded-xl border border-rich-black-6 shadow-xl overflow-hidden min-h-10">
      {/* Terminal Top Bar */}
      <div className="flex flex-row justify-between items-center px-4 py-2 border-b border-rich-black-6">
        <div className="flex space-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-500" />
          <div className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <p className="text-xs font-mono text-gray-300">zsh — coder.ts</p>
        <div />
      </div>

      {/* Terminal Body */}
      <div className="px-4 py-2 font-mono text-sm text-gray-200 leading-relaxed">
        <div className="text-green-400">
          <span className="text-indigo-400">~/portfolio</span>$ node coder.ts
        </div>
        <CodeBlock code={code} />
        <span className="inline-block h-4 w-2 bg-green-400 animate-pulse mt-2"></span>
      </div>
    </div>
  );
};
