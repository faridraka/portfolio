import Link from "next/link";

export default function NavSection(){
  return(
    <nav className="bg-transparent">
        <div className="flex flex-row justify-between items-center h-auto py-4">
          <h1 className="shrink-0 text-xl lg:text-3xl font-bold text-vivid-yellow-6">FARID RAKA</h1>
          <ul className="hidden md:flex flex-row gap-8 text-sm cursor-pointer transition-all">
            <Link className="hover:text-vivid-yellow-8 duration-75" href={"#about"} >ABOUT</Link>
            <Link className="hover:text-vivid-yellow-8 duration-75" href={"#"} >EXPERIENCE</Link>
            <Link className="hover:text-vivid-yellow-8 duration-75" href={"#skills"} >SKILLS</Link>
            <Link className="hover:text-vivid-yellow-8 duration-75" href={"#"} >EDUCATION</Link>
            <Link className="hover:text-vivid-yellow-8 duration-75" href={"#projects"} >PROJECTS</Link>
          </ul>
        </div>
      </nav>
  )
}