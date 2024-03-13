import { Grid } from "@mui/material";
import React, { useState } from "react";
import { Rating } from "@material-tailwind/react";
import ProductCounter from "./ProductCounter";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import ProductFullSlider from "./ProductFullSlider";
import Section from "../Section/Section";
import { Link } from "react-router-dom";
const ProductDetails = ({ variant }) => {
  const [selectedColor, setSelectedColor] = useState("proRed");
  const [selectedSize, setSelectedSize] = useState("G");

  const colors = [
    { name: "proRed", bg: "bg-proRed" },
    { name: "black", bg: "bg-black" },
    { name: "brown", bg: "bg-brown" },
    { name: "green", bg: "bg-green" },
  ];

  const sizes = [
    { name: "G", label: "Grande" },
    { name: "M", label: "Mediano" },
    { name: "P", label: "Pequeño" },
  ];

  const handleColorClick = (colorName) => {
    setSelectedColor(colorName);
  };

  const handleSizeClick = (sizeName) => {
    setSelectedSize(sizeName);
  };

  return (
    <div>
      {!variant && (
        <>
          <div className="mb-16 flex flex-wrap  gap-8 justify-center md:justify-between  items-center outline-none py-2 pb-12 pt-12 border-b-2 border-t-2 border-gray-200
        ">
            <div>
              <h2 className="text-5xl ">Detalles del producto</h2>
            </div>
          </div>
        </>
      )}

      <Grid container spacing={!variant ? { md: 2, lg: 10 } : { md: 2 }}>
        <Grid item xs={12} md={!variant ? 7 : 5.5}>
          <ProductFullSlider variant={variant}></ProductFullSlider>
        </Grid>
        <Grid item xs={12} md={!variant ? 5 : 6.5}>
          <div
            className={`flex-col flex ${!variant ? "gap-14" : "gap-4"
              }  px-5 py-2`}
          >
            <div>
              <div className="flex justify-between mb-2 flex-wrap gap-2">
                <Link
                  to={"/producto"}
                  className="text-2xl hover:text-brown  text-black cursor-pointer"
                >
                  Nombre del producto
                </Link>
                {!variant && <Rating value={4} readonly />}
              </div>
              <div
                className={`flex justify-between text-greyLetter ${!variant ? "text-lg" : "text-base"
                  } `}
              >
                <p className="">$500</p>
                {!variant && (
                  <p>
                    {" "}
                    <span className="text-black mr-1">SKU:</span>123122
                  </p>
                )}
              </div>
            </div>
            <p
              className={`text-greyLetter  ${!variant ? "text-lg" : "text-base"
                } `}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
              nisi, culpa minus quidem asperiores delectus provident corporis
              autem dolores. Laudantium fuga sint iure.
            </p>
            <div>
              <div className="mb-5 flex items-center">
                <p className="mr-4 sm:mr-11 text-lg">Color</p>
                <div className="flex gap-2 sm:gap-5">
                  {colors.map((color) => (
                    <div
                      key={color.name}
                      className={`relative rounded-full w-9 h-9 cursor-pointer ${color.bg} `}
                      onClick={() => handleColorClick(color.name)}
                    >
                      {selectedColor === color.name && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M17.293 5.293a1 1 0 0 1 0 1.414l-10 10a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L7 14.586l9.293-9.293a1 1 0 0 1 1.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-2 flex items-center">
                <p className="mr-5 text-lg">Tamaño</p>
                <div className="flex gap-5">
                  {sizes.map((size) => (
                    <div
                      key={size.name}
                      className={`relative border-2  text-sm w-9 h-9 rounded-full flex justify-center items-center cursor-pointer ${selectedSize === size.name
                        ? "border-black/[0.5] text-black"
                        : "text-greyLetter"
                        }`}
                      onClick={() => handleSizeClick(size.name)}
                    >
                      {size.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="mb-5">
                <ProductCounter></ProductCounter>
              </p>
              <div className="flex gap-5 text-base text-greyLetter">
                <div className="cursor-pointer transition duration-500 hover:text-brown">
                  {" "}
                  <div className="inline mr-2">
                    <FavoriteBorderIcon fontSize={"small"}></FavoriteBorderIcon>
                  </div>
                  Agregar a favoritos
                </div>
                <div className="cursor-pointer transition duration-500 hover:text-brown">
                  <div className="inline mr-2">
                    <CompareArrowsIcon fontSize={"small"}></CompareArrowsIcon>{" "}
                  </div>
                  Agregar para comparar
                </div>
              </div>
            </div>
            <p className="text-sm">
              Categoria: <span className="text-brown">Mascotas</span>{" "}
            </p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default ProductDetails;
