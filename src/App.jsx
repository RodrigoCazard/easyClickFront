import "./App.css";
import Hero from "./components/layouts/Hero/Hero";

import Navbar from "./components/layouts/NavBar/Navbar";
import Section from "./components/layouts/Section/Section";

import Carousel from "./components/shared/Carousel/Carousel";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar></Navbar>
      <Hero></Hero>
      <Section
        title="destacados"
        backgroundColor="greySection"
        content={<Carousel />}
      ></Section>{" "}
    </div>
  );
}

export default App;
