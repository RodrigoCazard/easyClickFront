import React from "react";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";

import ProductDetails from "../../components/layouts/ProductDetails/ProductDetails";
import Footer from "../../components/layouts/Footer/Footer";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Section from "../../components/layouts/Section/Section";
const links = [{ label: "Productos", url: "#" }];

const ProductPage = () => {
  return (
    <div className="overflow-hidden">
      <Navbar variant={"perfil"} />
      <BreadCrumb links={links} />

      <Section content={<ProductDetails></ProductDetails>} />
      <Footer></Footer>
    </div>
  );
};

export default ProductPage;
