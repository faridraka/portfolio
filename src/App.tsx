import "./App.css";
import About from "./section/About/about";
import Header from "./section/Home/header";
import Navbar from "./components/navbar";
import Project from "./section/Project";
import Skills from "./section/Skills";
import Contact from "./section/contact";
import Footer from "./components/footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Skills />
      <About />
      <Project />
      <Contact />
      <Footer />
      <Toaster />
    </>
  );
}

export default App;
