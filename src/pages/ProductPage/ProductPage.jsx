import React from "react";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import Navbar from "../../components/layouts/NavBar/Navbar";
const links = [{ label: "Productos", url: "#" }];

const ProductPage = () => {
  return (
    <div>
      <Navbar variant />
      <BreadCrumb links={links} />
    </div>
  );
};

export default ProductPage;
