import { CircularProgress, Divider } from "@mui/material";

import { styled } from "@mui/material/styles";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { useContext, useEffect, useState } from "react";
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

import { UserContext } from "../../../context/UserContext/UserContext";
import { toast } from "react-toastify";
const ItemCard = ({ product, paramId, variant }) => {
  const isNewProduct = () => {
    const currentDate = new Date(); // Obtener la fecha actual
    const productDate = new Date(product.date_created);
    const differenceInTime = currentDate.getTime() - productDate.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);

    return differenceInDays < 30;
  };

  const [isFavorite, setIsFavorite] = useState(false);

  const { addOrDeleteFavorite, token, favoritesIds } = useContext(UserContext);

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (favoritesIds.includes(product._id)) setIsFavorite(true);
    else setIsFavorite(false);
  }, [favoritesIds, token]);

  const toggleFavorite = async () => {
    if (!token) {
      toast.error("Debes ingresar para agregar a favoritos");
      return 0;
    }

    setIsLoading(true);

    await addOrDeleteFavorite(product._id)
      .then(() => {
        setIsFavorite(!isFavorite);
      })
      .finally(() => setIsLoading(false));
  };

  const [open, setOpen] = useState(false);

  const [width, setWidth] = useState(window.innerWidth);

  const [colors, setColors] = useState([]);

  const [colorsHexs, setColorsHexs] = useState([]);

  const handleOpen = () => {
    setOpen(!open);
  };

  useEffect(() => {
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
    });
  }, []);

  useEffect(() => {
    const colors = product.sizes.map((size) =>
      size.variants.map((variant) => variant.color)
    );

    const colorsHexs = product.sizes.map((size) =>
      size.variants.map((variant) => variant.colorHex)
    );

    const colorSet = new Set(colors.flat());

    const colorHexSet = new Set(colorsHexs.flat());

    setColors([...colorSet]);

    setColorsHexs([...colorHexSet]);
  }, [product]);

  return (
    <div
      data-aos="fade-zoom-in"
      data-aos-delay={product?._id * 100}
      data-aos-offset="300"
      className={`${variant && "mx-2"} group`}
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
          <ProductDetails
            variant={true}
            paramId={paramId}
            handleOpen={handleOpen}
          ></ProductDetails>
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

      <div className="relative h-96  overflow-hidden group ">
        {!product.status && (
          <div
            className={`  
             absolute z-50 px-3 py-1 w-full text-center  bottom-1/2 left-1/2  translate-y-1/2 -translate-x-1/2 bg-proRed text-white text-xl`}
          >
            No hay stock
          </div>
        )}

        {isNewProduct() && (
          <div
            className={`  ${
              product.discount ? "top-14" : "top-4"
            } absolute z-50 px-2 py-1  left-4 bg-green text-white text-base`}
          >
            Nuevo
          </div>
        )}

        {product.discount ? (
          <div
            className={` absolute z-50 px-2 py-1 top-4 left-4 bg-black text-white text-base`}
          >
            -{product.discount}%
          </div>
        ) : null}
        <Link
          to={`/producto/${product._id}`}
          href="single-product.html"
          className=" w-full h-full overflow-hidden "
        >
          <img
            src={product.images[0].image}
            alt=""
            className=" w-full h-full object-cover group-hover:scale-105  transition-transform duration-500 ease-in-out  "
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
          {/* {product.status && (
            <div className="absolute -top-5 pt-5 flex flex-col justify-end items-end w-full px-4 ">
              <button
                onClick={handleOpen}
                className="bg-white z-10 p-2 rounded-full flex mb-2 transition-all duration-500 ease-in-out opacity-0 transform -translate-y-4 group-hover:opacity-100 group-hover:translate-y-4 shadow-lg hover:scale-125"
              >
                <ZoomInIcon
                  fontSize="small"
                  style={{
                    color: "grey",
                  }}
                />
              </button>
            </div>
          )} */}

          <div
            className={`absolute  flex flex-col justify-end items-end w-full px-4 `}
          >
            <button
              onClick={toggleFavorite}
              className="bg-white p-2 rounded-full flex mb-2 transition-all duration-500 ease-in-out opacity-0 transform -translate-y-4 group-hover:opacity-100 group-hover:translate-y-4 shadow-lg hover:scale-125"
            >
              {isLoading ? (
                <CircularProgress color="warning" size={20}></CircularProgress>
              ) : (
                <>
                  {" "}
                  {!isFavorite ? (
                    <FavoriteBorderOutlinedIcon
                      fontSize="small"
                      style={{
                        color: "grey",
                      }}
                    />
                  ) : (
                    <FavoriteOutlinedIcon
                      fontSize="small"
                      style={{
                        color: "red",
                      }}
                    ></FavoriteOutlinedIcon>
                  )}
                </>
              )}
            </button>
          </div>

          {product.status && (
            <button
              onClick={handleOpen}
              className="border-black text-white bg-black duration-500 ease-in-out outline-none border-2  px-6 py-3 text-sm absolute bottom-0 transition-all transform translate-y-full group-hover:-translate-y-0 w-full font-notoBold opacity-0 group-hover:opacity-100 hover:scale-110"
            >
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

      <div className=" text-start pt-0">
        <div className=" h-[50px] mt-1  flex items-start">
          <p className="text-base mb-1  font-notoMedium ">{product.title}</p>
        </div>

        <div className="mt-1 flex items-start">
          <p className="text-sm w-full font-notoLight">De madera</p>
        </div>

        <Divider
          sx={{
            marginTop: "2px",
          }}
        />

        <div className="flex items-center justify-between mb-4 mt-1">
          <div className="flex gap-2">
            {colors.map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: colorsHexs[index] }}
              ></div>
            ))}
          </div>
          <div className="flex items-center">
            <p className="text-base">
              {product.discount ? (
                <span className="line-through text-gray-500 font-notoBold">
                  ${product.min_price}
                </span>
              ) : (
                ""
              )}
              <span
                className={`text-gray-800 font-notoBold ${
                  product.discount ? "ml-3" : "ml-0"
                }`}
              >
                <span className={`text-gray-800 font-notoBold `}>Desde </span>$
                {Math.abs(
                  (product.min_price * product.discount) / 100 -
                    product.min_price
                ).toFixed(2)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
