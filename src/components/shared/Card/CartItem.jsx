import React, { useContext, useState } from "react";
import { CartContext } from "../../../context/CartContext/Cartcontext";
import { Backdrop, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export const CartItem = ({ item }) => {
  const { removeProduct } = useContext(CartContext);
  const [isLoading, setIsLoading] = useState(false);

  const removeToCart = ({ item }) => {
    console.log(item);
    setIsLoading(true);
    removeProduct({
      productId: item?.product?._id,
      size: item?.size,
      color: item?.color,
      colorHex: item?.colorHex,
      quantity: item?.quantity,
      price: item?.price,
    })
      .then(() => setIsLoading(false))
      .catch(() => toast.error("Hubo un error"));
  };

  return (
    <div className="relative">
      {" "}
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <Link
        to={`/producto/${item.product._id}`}
        key={item._id}
        className="flex py-6 group hover:bg-black/[0.03] px-6 transition    rounded-lg"
      >
        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
          <img
            src={item.product.images[0].image}
            alt="Imagen del producto"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="ml-4 flex flex-1 flex-col">
          <div>
            <div className="flex justify-between font-medium text-gray-900">
              <a className="group-hover:text-brown cursor-pointer">
                {item.product.title}
              </a>

              <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <p
              style={{ backgroundColor: item.colorHex }}
              className={`mt-1 w-4 h-4 rounded-full  text-sm  text-gray-500`}
            ></p>

            <p className="mt-1 text-sm inline text-gray-500">{item.size}</p>
          </div>
          <div className="flex flex-1 items-end justify-between text-base">
            <p className="text-black">Cant. {item.quantity}</p>
          </div>
        </div>
      </Link>
      <div className="flex">
        <button
          onClick={() => removeToCart({ item })}
          type="button"
          className="font-bold absolute right-0 bottom-0 p-5 hover:text-proRed hover:scale-110 transition text-proRed/[0.7] z-50"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};
