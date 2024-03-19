import { Grid } from "@mui/material";

import { styled } from "@mui/material/styles";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { useEffect, useState } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import ProductDetails from "../../layouts/ProductDetails/ProductDetails";
const ItemCard = ({ product, paramId, variant }) => {
  const [open, setOpen] = useState(false);

  const [width, setWidth] = useState(window.innerWidth);

  const handleOpen = () => {
    setOpen(!open);
  };

  useEffect(() => {
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
    });
  }, []);

  return (
    <div
      data-aos="fade-zoom-in"
      data-aos-delay={product?._id * 100}
      data-aos-offset="400"
      className={`${variant && "mx-2"} group `}
    >
      <Dialog
        open={open}
        size="lg"
        handler={handleOpen}
        className="rounded-none"
      >
        <DialogBody
          className={`h-[482px] relative ${
            width <= 899 ? "overflow-y-scroll" : "overflow-y-hidden"
          }`}
        >
          <ProductDetails variant={true} paramId={paramId}></ProductDetails>
          <div
            className={`absolute top-0 ${
              width <= 899 ? "left-0" : `right-0`
            } w-8 h-8 flex justify-center items-center cursor-pointer bg-black text-white text-lg`}
            onClick={handleOpen}
          >
            <CloseRoundedIcon />
          </div>
        </DialogBody>
      </Dialog>

      <div className="  relative mb-6 h-96 overflow-hidden group ">
        {!product.status && (
          <div
            className={`  ${
              product.discount ? "top-14" : "top-4"
            } absolute z-50 px-2 py-1  left-4 bg-proRed text-white text-sm`}
          >
            No hay stock
          </div>
        )}
        {product.discount ? (
          <div
            className={` absolute z-50 px-2 py-1 top-4 left-4 bg-black text-white text-sm`}
          >
            -{product.discount}%
          </div>
        ) : null}
        <Link
          to={`/producto/${product._id}`}
          href="single-product.html"
          className=" w-full h-full overflow-hidden"
        >
          <img
            src={product.images[0].image}
            alt=""
            className=" w-full h-full object-cover group-hover:scale-105  transition-transform duration-500 ease-in-out"
          />
          <img
            src={product.images[1].image}
            alt=""
            className={` w-full h-full object-cover absolute top-0 left-0  opacity-0 transition duration-500 
              group-hover:opacity-100
            `}
          />
        </Link>

        <div className="absolute  inset-0 flex flex-col justify-between items-center transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100 cursor-pointer">
          {product.status && (
            <div className="absolute -top-5 pt-5 flex flex-col justify-end items-end w-full px-4 ">
              <button
                onClick={handleOpen}
                className="bg-white z-10 p-2 rounded-full flex mb-2 transition-all duration-500 ease-in-out opacity-0 transform -translate-y-4 group-hover:opacity-100 group-hover:translate-y-4 shadow-lg"
              >
                <ZoomInIcon
                  fontSize="small"
                  style={{
                    color: "grey",
                  }}
                />
              </button>
            </div>
          )}

          <div
            className={`absolute ${
              product.status ? "-top-5 pt-16" : " "
            }  flex flex-col justify-end items-end w-full px-4 `}
          >
            <button className="bg-white p-2 rounded-full flex mb-2 transition-all duration-500 ease-in-out opacity-0 transform -translate-y-4 group-hover:opacity-100 group-hover:translate-y-4 shadow-lg">
              <FavoriteBorderOutlinedIcon
                fontSize="small"
                style={{
                  color: "grey",
                }}
              />
            </button>
          </div>

          {product.status && (
            <button className="border-black text-white bg-black duration-500 ease-in-out outline-none border-2 px-6 py-3 text-sm absolute bottom-0 transition-all transform translate-y-full group-hover:translate-y-0 w-full font-octarineBold opacity-0 group-hover:opacity-100">
              <p>
                <ShoppingCartOutlinedIcon
                  fontSize="small"
                  style={{
                    marginRight: "5px",
                    marginBottom: "2px",
                  }}
                />
                Agregar al carrito
              </p>
            </button>
          )}

          <Link to={`/producto/${product._id}`} className="h-full w-full">
            {" "}
          </Link>
        </div>
      </div>

      <div className="text-center pb-16">
        <p className="text-lg mb-1 font-octarineBold">{product.title}</p>
        <p className="text-base">
          {product.discount ? (
            <span className="line-through text-gray-500 font-octarineBold">
              ${product.min_price}
            </span>
          ) : (
            ""
          )}
          <span className="text-gray-800 ml-3 font-octarineBold">
            $
            {Math.abs(
              (product.min_price * product.discount) / 100 - product.min_price
            ).toFixed(2)}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ItemCard;
