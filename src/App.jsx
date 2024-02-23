import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import Hero from "./components/layouts/Hero/Hero";
import MoreInfo from "./components/layouts/MoreInfo/MoreInfo";

import Navbar from "./components/layouts/NavBar/Navbar";
import Section from "./components/layouts/Section/Section";
import SubCategories from "./components/layouts/SubCategories/SubCategories";
import Wholesale from "./components/layouts/Wholesale/Wholesale";

import ItemCarousel from "./components/shared/Carousel/ItemCarousel";
function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Section
        title="destacados"
        large
        content={<ItemCarousel />}
      ></Section>{" "}
      <Section backgroundColor={"brown"} content={<SubCategories />}></Section>{" "}
      <Wholesale />
      <Section content={<MoreInfo />}></Section> <Footer></Footer>
    </>
  );
}

export default App;
