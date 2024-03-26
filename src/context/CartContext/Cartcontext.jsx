import { createContext, useEffect, useState } from "react";

import { toast } from "react-toastify";

import { globalFetch } from "../../hooks/useFetch/useFetch";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [currentCart, setCurrentCart] = useState("");

  const getCart = async () => {
    try {
      const response = await globalFetch(
        "/carts/getOrCreateCart",
        "GET",
        null,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch {
      return {
        errors: "Algo salio mal, intente nuevamente",
      };
    }
  };

  const addProduct = async (product) => {
    try {
      const response = await globalFetch(
        "/carts/addProduct",
        "POST",
        null,
        product
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        toast.success("Producto agregado correctamente");
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch {
      toast.error("Algo salio mal, intente nuevamente");
      return {
        errors: "Algo salio mal, intente nuevamente",
      };
    }
  };
  const removeProduct = async (product) => {
    console.log(product);
    try {
      const response = await globalFetch(
        "/carts/removeProduct",
        "POST",
        null,
        product
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        toast.success("Producto eliminado correctamente");
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch {
      toast.error("Algo salio mal, intente nuevamente");
      return {
        errors: "Algo salio mal, intente nuevamente",
      };
    }
  };

  return (
    <CartContext.Provider
      value={{
        removeProduct,
        currentCart,
        getCart,
        addProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
