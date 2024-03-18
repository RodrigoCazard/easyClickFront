import React from "react";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";

import ProductDetails from "../../components/layouts/ProductDetails/ProductDetails";
import Footer from "../../components/layouts/Footer/Footer";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Section from "../../components/layouts/Section/Section";
import ItemList from "../../components/shared/ItemList/ItemList";
import { ProductInfo } from "../../components/layouts/ProductDetails/ProductInfo";
const links = [{ label: "Productos", url: "#" }];
import { motion } from "framer-motion";

import { Divider } from "@mui/material";

const ProductPage = () => {
  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar variant={"perfil"} />
      <BreadCrumb links={links} />

      <Section
        content={
          <>
            <ProductDetails></ProductDetails>
          </>
        }
      />

      <ProductInfo></ProductInfo>
      {/* <Section
        title={"Relacionados"}
        subtitle={"Explora mas productos relacionados"}
        large
        content={<ItemList></ItemList>}
      ></Section> */}

      <Footer></Footer>
    </motion.div>
  );
};

export default ProductPage;
