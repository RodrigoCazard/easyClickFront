import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import Section from "../../components/layouts/Section/Section";
import { ProductList } from "./ProductList";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";

export const ProductListPage = () => {
  let { category } = useParams();

  return (
    <div className="overflow-hidden">
      <Navbar variant></Navbar>
      <BreadCrumb></BreadCrumb>
      <Section large content={<ProductList></ProductList>}></Section>
      <Footer></Footer>
    </div>
  );
};
