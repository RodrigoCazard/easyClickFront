import { Divider, Grid } from "@mui/material";
import React, { useState } from "react";
import ItemCard from "../../components/shared/Card/ItemCard";
import prodImg from "../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import prodImg2 from "../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";

const products = [
  {
    id: 1,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 1",
    productPrice: "$1700.00",
    productOldPrice: null,
    delay: 0.1, // Opcional, si quieres aplicar animaciones con delay
  },
  {
    id: 2,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 2",
    productPrice: "$2500.00",
    productOldPrice: "$2800.00",
    delay: 0.2,
  },
  {
    id: 3,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 3",
    productPrice: "$800.00",
    productOldPrice: null,
    delay: 0.2,
  },
  {
    id: 4,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 4",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 5,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 5",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 6,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 6",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 7,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 7",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 8,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 8",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 9,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 9",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 10,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 10",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
];

export const ProductList = () => {
  const [columnNumber, setColumnNumber] = useState(3);

  const handleColumnNumber = (number) => {
    setColumnNumber(number);
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={2.5}>
        <div>Categoria</div>
        <div className="my-5">
          <Divider variant="middle" />
        </div>
        <div>
          <h2 className="mb-4">Color</h2>
          <div className="flex flex-col gap-2 cursor-pointer ">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full  bg-black/[0.7]"></div>
              <p className="text-sm">Negro</p>
            </div>

            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-5 h-5 rounded-full  bg-proRed/[0.7]"></div>
              <p className="text-sm">Rojo</p>
            </div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-5 h-5 rounded-full  bg-green/[0.7]"></div>
              <p className="text-sm">Verde</p>
            </div>
            <div className="flex items-center gap-3 ">
              <div className="w-5 h-5 rounded-full  bg-brown/[0.7]"></div>
              <p className="text-sm">Marron</p>
            </div>
          </div>
        </div>
        <div className="my-5">
          <Divider variant="middle" />
        </div>
        <div>
          <h2 className="mb-4">Tamaño</h2>
          <div className="flex flex-col gap-2 cursor-pointer ">
            <div className="flex items-center gap-3 ">
              <div className="w-6 h-6 rounded-full   text-[15px] text-center border  text-black/[0.6] border-black/[0.6]">
                P
              </div>
              <p className="text-sm">Pequeño</p>
            </div>

            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-6 h-6 rounded-full  text-[14px] text-center  border text-black/[0.6] border-black/[0.6]">
                M
              </div>
              <p className="text-sm">Mediano</p>
            </div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-6 h-6 rounded-full    text-[15px] text-center   border text-black/[0.6] border-black/[0.6]">
                G
              </div>
              <p className="text-sm">Grande</p>
            </div>
            <div className="flex items-center gap-3 ">
              <div className="w-6 h-6 rounded-full  text-[15px] text-center   border text-black/[0.6] border-black/[0.6]">
                U
              </div>
              <p className="text-sm">Unico</p>
            </div>
          </div>
        </div>
      </Grid>
      <Grid item xs={9.5}>
        <div className="flex justify-between">
          <div>
            {" "}
            <p className="text-sm ml-5 inline mr-4 ">
              Mostrando 1-12 de 120 resultados
            </p>
            <button onClick={() => handleColumnNumber(6)}>2/</button>
            <button onClick={() => handleColumnNumber(4)}>3/</button>
            <button onClick={() => handleColumnNumber(3)}>4</button>
          </div>

          <select></select>
        </div>
        <div>
          <Grid container className="mt-10">
            {products.map((product) => (
              <Grid item xs={columnNumber} key={product.id}>
                <ItemCard key={product.id} product={product} />
              </Grid>
            ))}
          </Grid>
        </div>
      </Grid>
    </Grid>
  );
};
