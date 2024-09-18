import "./App.css";
import About from "./components/About/about";
import Header from "./components/Home/header";
import Navbar from "./components/navbar";
import Project from "./components/Project";
import Skills from "./components/Skills";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Project />
      <Skills />
    </>
  );
}

export default App;
