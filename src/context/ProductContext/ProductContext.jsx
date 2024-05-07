import { createContext, useState } from "react";

import { globalFetch } from "../../hooks/useFetch/useFetch.js";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

      const [newProductsIds, setNewProductsIds] = useState([]);

      const [searchProducts, setSearchProducts] = useState([]);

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

      const getSearchProducts = async (params) => {

            try {

                  const searchQuery = params.search ? `&search=${params.search}` : "";

                  const endpoint = `/products/getAll?limit=${params.limit}&page=${params.page}${searchQuery}`;

                  const response = await globalFetch(
                        endpoint,
                        "GET",
                        null,
                        null
                  );

                  if (response.statusCode !== 200) {

                        return {
                              errors: response.message
                        }

                  }

                  setSearchProducts(response.payload.docs);

                  console.log("Productos de la búsqueda:", response.payload.docs);

                  return {
                        message: "Productos de la búsqueda obtenidos correctamente",
                        products: response.payload.docs
                  }

            } catch (error) {

                  return {
                        errors: "Error al obtener los productos de la búsqueda",
                        message: error.message
                  }

            }

      }

      return (
            <ProductContext.Provider value={{
                  newProductsIds,
                  consultNewProducts,
                  searchProducts,
                  getSearchProducts
            }}>
                  {children}
            </ProductContext.Provider>
      )

};