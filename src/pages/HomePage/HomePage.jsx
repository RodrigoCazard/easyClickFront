import React from "react";
// import Navbar from "../../components/layouts/NavBar/Navbar";
// import Hero from "../../components/layouts/Hero/Hero";
import Section from "../../components/layouts/Section/Section";
import Wholesale from "../../components/layouts/Wholesale/Wholesale";
import ItemCarousel from "../../components/shared/Carousel/ItemCarousel";
import MoreInfo from "../../components/layouts/MoreInfo/MoreInfo";
import SubCategories from "../../components/layouts/SubCategories/SubCategories";
import Header from "../../components/layouts/Header/Header";

const HomePage = () => {
  return (
    <>
      {/* <Navbar />
      <Hero /> */}
      <Header></Header>
      <Section
        title="destacados"
        large
        content={<ItemCarousel />}
      ></Section>{" "}
      <Section backgroundColor={"brown"} content={<SubCategories />}></Section>
      <Wholesale />
      <Section content={<MoreInfo />}></Section>
    </>
  );
};

export default HomePage;
