import React from "react";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";

import ProductList from "./ProductList";
const links = [{ label: "Productos", url: "#" }];

const ProductPage = () => {
  return (
    <div>
      <BreadCrumb links={links} />
      <ProductList></ProductList>
    </div>
  );
};

export default ProductPage;
