import React, { useContext, useState } from "react";
import { useCartDrawer } from "../../../../context/CartDrawerContext/CartDrawerContext";
import { CartContext } from "../../../../context/CartContext/Cartcontext";
import BasicButton from "../../../core/Button/BasicButton";
import { toast } from "react-toastify";
import { Backdrop, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
export const NewCartDrawer = () => {
  const { currentCart, removeProduct } = useContext(CartContext);
  const [isLoading, setIsLoading] = useState(false);

  const removeToCart = ({ item }) => {
    setIsLoading(true);
    removeProduct({
      productId: item?.product?._id,
      size: item?.size,
      color: item?.color,
    })
      .then(() => setIsLoading(false))
      .catch(() => toast.error("Hubo un error"));
  };

  const { isOpen, toggleSidebar } = useCartDrawer();
  return (
    <>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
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

                              <p className="ml-4">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                            <p
                              style={{ backgroundColor: item.colorHex }}
                              className={`mt-1 w-4 h-4 rounded-full  text-sm  text-gray-500`}
                            ></p>

                            <p className="mt-1 text-sm inline text-gray-500">
                              {item.size}
                            </p>
                          </div>
                          <div className="flex flex-1 items-end justify-between text-base">
                            <p className="text-black">Cant. {item.quantity}</p>

                            <div className="flex">
                              <button
                                onClick={() => removeToCart({ item })}
                                type="button"
                                className="font-bold hover:text-proRed hover:scale-110 transition text-proRed/[0.7] z-50"
                              >
                                Eliminar
                              </button>
                            </div>
                          </div>
                        </div>
                      </Link>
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
              <div className="mt-6 w-full" onClick={() => toggleSidebar()}>
                <BasicButton title={"Checkout"} fullWidth />
              </div>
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
