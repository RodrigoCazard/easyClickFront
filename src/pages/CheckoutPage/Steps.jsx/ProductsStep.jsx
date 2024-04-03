import React, { useContext } from "react";
import { CartContext } from "../../../context/CartContext/Cartcontext";
import { Link } from "react-router-dom";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { CartItem } from "../../../components/shared/Card/CartItem";
export const ProductsStep = () => {
  const { currentCart } = useContext(CartContext);

  return (
    <div className="mt-8   ">
      {currentCart?.items?.length === 0 || !currentCart ? (
        <div className="flex flex-col items-center gap-1 text-greyLetter mt-5">
          <ShoppingCartOutlinedIcon></ShoppingCartOutlinedIcon>
          <div className="flex justify-center items-center  text-base ">
            No hay productos en el carrito
          </div>
        </div>
      ) : (
        <div className="flow-root">
          <ul role="list" className="-my-6 divide-y divide-gray-200">
            {/*  --------------------------- Carrito de compras --------------------------- */}

            {currentCart?.items?.map((item) => (
              <CartItem item={item} key={item._id} />
            ))}

            {/*  ---------------------------------------------- --------------------------- */}
          </ul>
        </div>
      )}
    </div>
  );
};
