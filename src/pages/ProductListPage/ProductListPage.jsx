import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import Section from "../../components/layouts/Section/Section";
import { ProductList } from "./ProductList";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import { ProductTitle } from "./ProductTitle";
import { motion } from "framer-motion";
export const ProductListPage = () => {
  let { category } = useParams();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden"
    >
      <Navbar variant></Navbar>
      <Section large content={<ProductList></ProductList>}></Section>
      <Footer></Footer>
    </motion.div>
  );
};
