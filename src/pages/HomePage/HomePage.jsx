import React from "react";
// import Navbar from "../../components/layouts/NavBar/Navbar";
// import Hero from "../../components/layouts/Hero/Hero";
import Section from "../../components/layouts/Section/Section";
import Wholesale from "../../components/layouts/Wholesale/Wholesale";

import MoreInfo from "../../components/layouts/MoreInfo/MoreInfo";
import SubCategories from "../../components/layouts/SubCategories/SubCategories";
import Header from "../../components/layouts/Header/Header";
import Categories from "../../components/layouts/Categories/Categories";

import { Divider } from "@mui/material";

import ItemList from "../../components/shared/ItemList/ItemList.jsx";
import { Banner } from "../../components/shared/Banner/Banners.jsx";
import Footer from "../../components/layouts/Footer/Footer.jsx";
import { InfinityLogo } from "../../components/shared/InfinityLogo/InfinityLogo.jsx";

const HomePage = () => {
  return (
    <>
      {/* <Navbar />
      <Hero /> */}
      <Header></Header>
      <Section content={<Categories />}></Section>
      <Divider />
      <Section
        title={"Hogar"}
        subtitle={"Nuevos productos"}
        large
        content={<ItemList></ItemList>}
      ></Section>

      <Banner />
      {/* <Section
        title="destacados"
        large
        content={<ItemCarousel />}
      ></Section>{" "} */}
      <Section content={<SubCategories />}></Section>
      <Wholesale />
      <InfinityLogo></InfinityLogo>
      <Section content={<MoreInfo />}></Section>
      <Footer />
    </>
  );
};

export default HomePage;
