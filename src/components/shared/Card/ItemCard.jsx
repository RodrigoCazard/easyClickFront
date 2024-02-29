import { Grid } from "@mui/material";

import { styled } from "@mui/material/styles";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
const ItemCard = ({ product }) => {
  return (
    <Grid
      item
      xs={12}
      sm={6}
      md={4}
      lg={3}
      xl={2.4}
      data-aos="fade-zoom-in"
      data-aos-delay={product.id * 100}
      data-aos-offset="400"
    >
      <div className="  relative mb-6 h-96 overflow-hidden group">
        <a
          href="single-product.html"
          className=" w-full h-full overflow-hidden"
        >
          <img
            src={product.imageSrc}
            alt=""
            className=" w-full h-full object-cover group-hover:scale-105 group-hover:blur-sm transition-transform duration-300 ease-in-out"
          />
        </a>
        <div className="absolute inset-0 flex flex-col justify-between items-center transition-opacity duration-500 ease-in-out group-hover:opacity-100">
          <div className="absolute top-0 pt-4 flex justify-between items-center w-full px-4 transition-all duration-500 ease-in-out group-hover:translate-y-0 transform -translate-y-full">
            <button className="bg-white p-2 rounded-full">
              <ZoomInIcon />
            </button>
            <button className="bg-white p-2 rounded-full">
              <FavoriteBorderOutlinedIcon />
            </button>
          </div>
          <button className="border-black text-white bg-black transition-all duration-500 ease-in-out outline-none border-2 px-6 py-2 uppercase text-sm absolute bottom-0 transform translate-y-full group-hover:translate-y-0 w-full">
            Agregar al carrito
          </button>
        </div>
      </div>
      <div className="text-center pb-16">
        <p className="text-lg font-semibold mb-1">{product.productName}</p>
        <p className="text-base">
          {product.productOldPrice && (
            <span className="line-through text-gray-500">
              {product.productOldPrice}
            </span>
          )}
          <span className="text-gray-800 ml-3">{product.productPrice}</span>
        </p>
      </div>
    </Grid>
  );
};

export default ItemCard;
