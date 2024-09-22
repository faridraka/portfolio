import "./App.css";
import About from "./section/About/about";
import Header from "./section/Home/header";
import Navbar from "./components/navbar";
import Project from "./section/Project";
import Skills from "./section/Skills";
import Certification from "./section/Certification";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Skills />
      <About />
      <Project />
      <Certification />
    </>
  );
}

export default App;
