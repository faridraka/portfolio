import SparklesText from "../../components/magicui/sparkles-text"
import FormContact from "./FormContact"

const Contact = () => {
  return(
    <section id="contact" className="container mb-28 mx-auto">
      <SparklesText text="Contact Me" className="md:text-4xl sm:text-3xl text-2xl" />
      <FormContact/> 
    </section>
  )
}

export default Contact