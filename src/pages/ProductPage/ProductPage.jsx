import React from "react";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import Navbar from "../../components/layouts/NavBar/Navbar";
import ProductList from "./ProductList";
const links = [{ label: "Productos", url: "#" }];

const ProductPage = () => {
  return (
    <div>
      <Navbar variant />
      <BreadCrumb links={links} />
      <ProductList></ProductList>
    </div>
  );
};

export default ProductPage;
