import React, { useContext, useState } from "react";
import { useCartDrawer } from "../../../../context/CartDrawerContext/CartDrawerContext";
import { CartContext } from "../../../../context/CartContext/Cartcontext";
import BasicButton from "../../../core/Button/BasicButton";
import { toast } from "react-toastify";
import { Backdrop, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { CartItem } from "../../../shared/Card/CartItem";
export const NewCartDrawer = () => {
  const { currentCart } = useContext(CartContext);

  const { isOpen, toggleSidebar } = useCartDrawer();
  return (
    <>
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen fixed z-50  top-0 left-0 h-screen "
        ></div>
      )}
      <div
        className={`fixed top-0 right-0  h-screen  bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="flex items-start justify-between">
              <div className="text-xl font-medium text-gray-900 b">
                Carrito de compras
              </div>

              <div className="ml-3 flex h-7 items-center">
                <button
                  type="button"
                  className="relative -m-2 p-2 text-black/[0.5] transition hover:text-black hover:scale-110"
                  onClick={toggleSidebar}
                >
                  <HighlightOffIcon fontSize="large"></HighlightOffIcon>
                </button>
              </div>
            </div>
            <hr className="mt-4" />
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
          </div>

          {currentCart?.items?.length !== 0 && (
            <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
              <div className="flex justify-between font-medium text-gray-900">
                <p>Subtotal</p>
                <p>${currentCart?.totals?.subtotal.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">
                Envio calculado en el checkout.
              </p>
              <Link
                to={"/checkout"}
                className="mt-6 w-full"
                onClick={() => toggleSidebar()}
              >
                <BasicButton full title={"Checkout"} fullWidth />
              </Link>
              <div className="mt-6 flex justify-center text-center text-base text-gray-500">
                <p>
                  o{" "}
                  <button
                    type="button"
                    className="font-medium hover:text-brown text-brown/[0.7]"
                    onClick={toggleSidebar}
                  >
                    Continuar comprando
                    <span aria-hidden="true"> &rarr;</span>
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
        <a href="a"></a>
      </div>
    </>
  );
};
