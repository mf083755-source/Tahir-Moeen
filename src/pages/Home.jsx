import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Stats from "../components/Stats";
import Expertise from "../components/Expertise";
import Timeline from "../components/Timeline";
import Company from "../components/Company";
import FeaturedProjects from "../components/FeaturedProjects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Stats />
      <Expertise />
      <Timeline />
      <Company />
      <FeaturedProjects />
      <Contact />
      <Footer />
    </>
  );
}