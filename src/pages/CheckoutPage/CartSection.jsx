import { Grid } from "@mui/material";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext/Cartcontext";
import { CartItem } from "../../components/shared/Card/CartItem";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CartTotals from "./CartTotals";
export const CartSection = () => {
  const { currentCart } = useContext(CartContext);

  return (
    <Grid container spacing={6}>
      <Grid item xs={7.5}>
        <div className="mt-8   ">
          {currentCart?.items?.length === 0 ? (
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
      </Grid>
      <Grid item xs={4.5}>
        <CartTotals></CartTotals>
      </Grid>
    </Grid>
  );
};
