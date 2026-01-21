"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import CodeBlock from "./global/codeblock";
import Button from "./global/Button";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { RiContactsFill } from "react-icons/ri";
import { IoMdDownload } from "react-icons/io";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row justify-center items-start gap-12 lg:gap-16 mt-8 md:mt-16">
      <Content />
      <TerminalCoderCard />
    </section>
  );
}

const Content = () => {
  const el = useRef(null);
  useEffect(() => {
    let typedInstance;
    let mounted = true;
    import("typed.js").then((TypedModule) => {
      if (!mounted) return;
      const TypedClass = TypedModule.default || TypedModule;
      typedInstance = new TypedClass(el.current, {
        strings: [
          "Fullstack Development",
          "Frontend Development",
          "Backend Development",
        ],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true,
        backDelay: 500,
      });
    });
    return () => {
      mounted = false;
      if (typedInstance) typedInstance.destroy();
    };
  }, []);
  return (
    <section className="w-full flex flex-col gap-8 order-1 md:order-0">
      <div className="text-2xl lg:text-3xl xl:text-4xl leading-10 lg:leading-12 xl:leading-14 font-bold ">
        <h1>Hello,</h1>
        <p>
          This is <span className="text-rich-black-8">Farid Raka Pratama</span>.
          I am an Computer Science student with experience in{" "}
        </p>
        <span className="text-vivid-yellow-6" ref={el} />
      </div>
      <div className="flex flex-row items-center gap-4">
        <SocialLink
          href="https://github.com/faridraka"
          label="Open Farid's GitHub profile in a new tab"
        >
          <FaGithub
            aria-hidden="true"
            focusable="false"
            className="size-6 md:size-8 text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </SocialLink>
        <SocialLink
          href="https://linkedin.com/in/faridraka"
          label="Open Farid's LinkedIn profile in a new tab"
        >
          <FaLinkedin
            aria-hidden="true"
            focusable="false"
            className="size-6 md:size-8 text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </SocialLink>
        <SocialLink
          href="https://www.instagram.com/fridrkaa/"
          label="Open Farid's Instagram profile in a new tab"
        >
          <FaInstagram
            aria-hidden="true"
            focusable="false"
            className="size-6 md:size-8 text-rich-black-7 hover:text-rich-black-8 hover:scale-105 transition-all"
          />
        </SocialLink>
      </div>
      <div className="flex flex-row justify-center md:justify-start gap-4">
        <Link href={"#contact"}>
          <Button icon={RiContactsFill} iconPosition="right" variant="outline">
            CONTACT ME
          </Button>
        </Link>
        <Link
          href={
            "https://docs.google.com/document/d/1vwjeYIkkbvWe6hFbXojywALpaKx1tCr8/edit?usp=sharing&ouid=114824886730543210292&rtpof=true&sd=true"
          }
          target="_blank"
          rel="noopener noreferrer"
          prefetch={false}
          aria-label="Open resume in a new tab"
        >
          <Button icon={IoMdDownload} iconPosition="right">
            GET RESUME
          </Button>
        </Link>
      </div>
    </section>
  );
};

const CODE = `  const coder: Coder = {
  name: "Farid Raka Pratama",
  skills: [
    "HTML", "CSS", "JavaScript", "TypeScript", 
    "Python", "Tailwind CSS", "React.js", "Next.js",
    "Node.js", "PostgreSQL", "MySQL","MongoDB"
  ],
  hardWorker: true,
  quickLearner: true,
  problemSolver: true,
};`;

const TerminalCoderCard = () => {
  return (
    <div className="w-full bg-rich-black-1 rounded-xl border border-rich-black-6 shadow-xl overflow-hidden min-h-10">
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
      <div className="px-2 lg:px-4 py-2 font-mono text-[10px] sm:text-xs lg:text-sm text-gray-200 lg:leading-relaxed">
        <div className="text-green-400">
          <span className="text-indigo-400">~/portfolio</span>$ node coder.ts
        </div>
        <CodeBlock code={CODE} />
        <span className="inline-block h-4 w-2 bg-green-400 animate-pulse mt-2"></span>
      </div>
    </div>
  );
};

// Small accessible wrapper for external social links
function SocialLink({ href, label, children }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      prefetch={false}
      aria-label={label}
      className="focus:outline-none focus:ring-2 focus:ring-vivid-yellow-6 rounded"
    >
      {children}
    </Link>
  );
}
