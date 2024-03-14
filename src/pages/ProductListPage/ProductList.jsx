import React, { useState } from "react";
import { Divider, Grid, Slider } from "@mui/material";
import ItemCard from "../../components/shared/Card/ItemCard";
import prodImg from "../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import prodImg2 from "../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import BasicButton from "../../components/core/Button/BasicButton";
import { Select } from "@material-tailwind/react";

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

const CategoriaItem = ({ texto, color }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="flex items-center gap-3 cursor-pointer group"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className={`w-6 h-6 rounded-full text-[12px] flex justify-center items-center ${
          !color && "border"
        } text-black/[0.6] border-black/[0.6] ${color}`}
        style={{ backgroundColor: color }}
      >
        {hover && (
          <span className={color ? "text-white" : "text-black"}>&#10004;</span>
        )}
      </div>
      <p className="text-sm text-greyLetter group-hover:text-brown">{texto}</p>
    </div>
  );
};

const Categoria = ({ titulo, items }) => (
  <div>
    <h2 className="mb-4">{titulo}</h2>
    <div className="flex flex-col gap-2 cursor-pointer">
      {items.map((item, index) => (
        <CategoriaItem key={index} texto={item.texto} color={item.color} />
      ))}
    </div>
  </div>
);

export const ProductList = () => {
  const [columnNumber, setColumnNumber] = useState(3);

  const [value, setValue] = React.useState([0, 100]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleColumnNumber = (number) => {
    setColumnNumber(number);
  };

  const categorias = [
    {
      titulo: "Filtrar por categoria",
      items: [
        { texto: "Hogar" },
        { texto: "Exhibidores" },
        { texto: "Mascotas" },
      ],
    },
    {
      titulo: "Filtrar por Color",
      items: [
        { color: "bg-black/[0.7]", texto: "Negro" },
        { color: "bg-proRed/[0.7]", texto: "Rojo" },
        { color: "bg-green/[0.7]", texto: "Verde" },
        { color: "bg-brown/[0.7]", texto: "Marron" },
      ],
    },
    {
      titulo: "Filtrar por tamaño",
      items: [
        { texto: "Pequeño" },
        { texto: "Mediano" },
        { texto: "Grande" },
        { texto: "Unico" },
      ],
    },
  ];

  const [sortBy, setSortBy] = useState("priceDesc");
  const [isOpen, setIsOpen] = useState(false);
  const handleSortByChange = (event) => {
    setSortBy(event.target.value);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={2.5}>
        {categorias.map((categoria, index) => (
          <div key={index}>
            <Categoria titulo={categoria.titulo} items={categoria.items} />
            {index < categorias.length - 1 && (
              <div className="my-5">
                <Divider variant="middle" />
              </div>
            )}
          </div>
        ))}

        <div className="my-5">
          <Divider variant="middle" />
        </div>
        <div className="mt-4 ">
          <h2 className="mb-4">Filtrar por precio</h2>
          <div className="w-[88%] mx-auto">
            <Slider
              getAriaLabel={() => "Temperature range"}
              value={value}
              onChange={handleChange}
              sx={{
                "& .MuiSlider-rail": {
                  backgroundColor: "rgba(0,0,0,0.4)",
                },
                "& .MuiSlider-track": {
                  backgroundColor: "black",
                  border: "1px solid black",
                },
                "& .MuiSlider-thumb": {
                  backgroundColor: "white",
                  border: "1px solid rgba(0,0,0,0.3)",
                },
                "& .MuiSlider-thumb:hover, .MuiSlider-thumb.Mui-focusVisible": {
                  boxShadow: "none",
                },
                "& .MuiSlider-thumb.Mui-active": {
                  boxShadow: "none",
                },
              }}
            />
          </div>
          <div className="flex justify-between items-center">
            <p className="text-base text-greyLetter">
              Precio: ${value[0] * 40} - ${value[1] * 40}{" "}
            </p>
            <BasicButton title={"Filtrar"} small full></BasicButton>
          </div>
        </div>
      </Grid>
      <Grid item xs={9.5}>
        <div className="flex justify-between">
          <div className="flex items-center justify-center">
            {" "}
            <p className="text-sm ml-5 inline text-greyLetter">
              Mostrando 1-12 de 120 resultados
            </p>
            <span className="mx-2 text-greyLetter/[0.5]"> |</span>
            <button
              onClick={() => handleColumnNumber(6)}
              className="flex mr-3 "
            >
              <div
                className={`${
                  columnNumber === 6 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
              <div
                className={`${
                  columnNumber === 6 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
            </button>
            <button onClick={() => handleColumnNumber(4)} className="flex mr-3">
              <div
                className={`${
                  columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
              <div
                className={`${
                  columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
              <div
                className={`${
                  columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
            </button>
            <button onClick={() => handleColumnNumber(3)} className="flex ">
              <div
                className={`${
                  columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
              <div
                className={`${
                  columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>{" "}
              <div
                className={`${
                  columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>{" "}
              <div
                className={`${
                  columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                } w-[9px] h-5  mr-1 border border-black/[0.3]`}
              ></div>
            </button>
          </div>
          <div className="relative inline-block">
            <div className="relative">
              <select
                value={sortBy}
                onChange={handleSortByChange}
                onClick={toggleDropdown}
                className=" text-greyLetter text-base outline-none w-52 p-2 hover:border-black appearance-none border border-black/[0.4] rounded-none"
              >
                <option value="default" className="">
                  Por defecto
                </option>
                <option value="priceDesc" className="hover:bg-greyLetter">
                  Precio Mayor
                </option>
                <option value="priceAsc">Precio Menor</option>
                <option value="popularity">Popularidad</option>
                <option value="relevance">Relevancia</option>
                <option value="discount">Productos en Oferta</option>
                <option value="newest">Productos Nuevos</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className={`h-6 w-6 transform transition-transform ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.293 8.293a1 1 0 011.414 0L10 10.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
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
