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
import { useNavigate } from "react-router-dom";
import EastOutlinedIcon from "@mui/icons-material/EastOutlined";

const ProductPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar variant={"perfil"} />

      <div className="mb-10 mx-12 lg:mb-0 container">
        <div
          onClick={handleGoBack}
          className="text-base mt-14 font-baskervilleItalic flex items-center mb-8 lg:mb-0 cursor-pointer hover:-translate-x-2 transition "
        >
          <EastOutlinedIcon
            style={{
              rotate: "180deg",
              color: "gray",
              marginRight: "10px",
            }}
          />
          <p className={`mt-1 `}>Volver</p>
        </div>

        <div className="h-fit lg:h-[300px] flex items-center justify-between   ">
          <div className="lg:text-7xl text-4xl relative z-20 font-baskervilleRegular capitalize ">
            <h2 className={`mb-0 sm:mb-12 lg:mb-0 `}>Detalles del productos</h2>
          </div>
        </div>
        <hr className="mb-6 hidden sm:block" />
      </div>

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

      <ItemList variant></ItemList>
      <Footer></Footer>
    </motion.div>
  );
};

export default ProductPage;
