export default function NavSection(){
  return(
    <nav className="bg-transparent">
        <div className="flex flex-row justify-between items-center h-auto py-4">
          <h1 className="shrink-0 text-xl lg:text-3xl font-bold text-vivid-yellow-6">FARID RAKA</h1>
          <ul className="hidden md:flex flex-row gap-8 text-sm cursor-pointer transition-all">
            <li className="hover:text-vivid-yellow-8 duration-75" >ABOUT</li>
            <li className="hover:text-vivid-yellow-8 duration-75" >EXPERIENCE</li>
            <li className="hover:text-vivid-yellow-8 duration-75" >SKILLS</li>
            <li className="hover:text-vivid-yellow-8 duration-75" >EDUCATION</li>
            <li className="hover:text-vivid-yellow-8 duration-75" >PROJECTS</li>
          </ul>
        </div>
      </nav>
  )
}