import { useEffect } from "react";
import "./App.css";
import Hero from "./components/layouts/Hero/Hero";

import Navbar from "./components/layouts/NavBar/Navbar";
import Section from "./components/layouts/Section/Section";

import Carousel from "./components/shared/Carousel/Carousel";

import AOS from "aos";
import "aos/dist/aos.css";
function App() {
  useEffect(() => {
    AOS.init({ once: true, offset: 500 });
  }, []);

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <div data-aos="fade-up">
        <Section
          data-aos="fade-up"
          title="destacados"
          backgroundColor="greySection"
          content={<Carousel />}
        ></Section>{" "}
      </div>
    </>
  );
}

export default App;
