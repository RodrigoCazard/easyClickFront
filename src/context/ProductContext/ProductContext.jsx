import { createContext, useState } from "react";

import { globalFetch } from "../../hooks/useFetch/useFetch.js";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

      const [newProductsIds, setNewProductsIds] = useState([]);

      const consultNewProducts = async () => {

            try {

                  const response = await globalFetch(
                        "/products/consultNews",
                        "GET",
                        null,
                        null
                  )

                  if (response.statusCode !== 200) {

                        return {
                              errors: response.message
                        }
                  }

                  setNewProductsIds(response.payload);

                  return {
                        message: "Productos nuevos obtenidos correctamente"
                  }

            } catch (error) {

                  return {
                        errors: "Error al obtener los productos nuevos",
                        message: error.message
                  }

            }

      }

      return (
            <ProductContext.Provider value={{
                  newProductsIds,
                  consultNewProducts
            }}>
                  {children}
            </ProductContext.Provider>
      )

};