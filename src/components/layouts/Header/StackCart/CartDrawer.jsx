import React, { useState, useEffect, useContext } from "react";

import img1 from "../../../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import img2 from "../../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Badge } from "@mui/material";
import BasicButton from "../../../core/Button/BasicButton";
import { CartContext } from "../../../../context/CartContext/Cartcontext";
const CartDrawer = () => {
  const { currentCart, removeProduct } = useContext(CartContext);

  const removeToCart = ({ item }) => {
    removeProduct({
      productId: item?.product?._id,
      size: item?.size,
      color: item?.color,
    });
  };

  useEffect(() => {
    console.log(currentCart);
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    toggleBodyScroll(!isOpen);
  };

  return (
    <div>
      <div onClick={toggleSidebar}>
        <Badge
          badgeContent={currentCart?.totals?.total_quantity}
          sx={{
            ".MuiBadge-badge": {
              zIndex: 0,
              backgroundColor: "black",
              color: "white",
            },
          }}
        >
          <ShoppingCartOutlinedIcon
            className="hover:scale-110 transform transition-transform duration-300 ease-in-out"
            sx={{
              fontSize: 28,
              opacity: 0.9,
              cursor: "pointer",
            }}
          />
        </Badge>
      </div>
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen absolute  top-0 left-0 h-screen "
        ></div>
      )}
      <div
        className={`fixed top-0 right-0  h-screen  bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="flex items-start justify-between">
              <div className="text-lg font-medium text-gray-900">
                Carrito de compras
              </div>
              <div className="ml-3 flex h-7 items-center">
                <button
                  type="button"
                  className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                  onClick={toggleSidebar}
                >
                  <span>X</span>
                </button>
              </div>
            </div>

            <div className="mt-8">
              <div className="flow-root">
                <ul role="list" className="-my-6 divide-y divide-gray-200">
                  {/*  --------------------------- Carrito de compras --------------------------- */}
                  {currentCart?.items?.map((item) => (
                    <li key={item._id} className="flex py-6">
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
                            <h3>
                              <a>{item.product.title}</a>
                            </h3>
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
                              className="font-medium hover:text-brown text-brown/[0.7]"
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}

                  {/*  ---------------------------------------------- --------------------------- */}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
            <div className="flex justify-between font-medium text-gray-900">
              <p>Subtotal</p>
              <p>${currentCart?.totals?.subtotal.toFixed(2)}</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500">
              Envio calculado en el checkout.
            </p>
            <div className="mt-6 w-full">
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
        </div>
        <a href="a"></a>
      </div>
    </div>
  );
};

export default CartDrawer;
