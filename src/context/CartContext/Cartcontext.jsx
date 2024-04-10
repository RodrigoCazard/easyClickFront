import { createContext, useEffect, useState } from "react";

import { toast } from "react-toastify";

import { globalFetch } from "../../hooks/useFetch/useFetch";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [currentCart, setCurrentCart] = useState("");

  const getCart = async (cart_id) => {
    console.log(cart_id);
    try {
      const response = await globalFetch(
        `/carts/getCart?cart_id=${cart_id}`,
        "GET",
        null,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        return response;
      }
    } catch (err) {
      console.log(err);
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

      console.log(response);

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        toast.success("Producto agregado correctamente");
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch (e) {
      return {
        errors: e + "Algo salio mal, intente nuevamente",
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

      console.log(response);

      if (response.statusCode === 200 || response.statusCode === 201) {
        setCurrentCart(response.payload);
        toast.warning("Producto eliminado correctamente");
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
        getCart,
        removeProduct,
        currentCart,
        addProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
