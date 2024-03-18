import { globalFetch } from "../../hooks/useFetch/useFetch";

export const getAllProducts = async (limit, page) => {
  try {
    const response = await globalFetch(
      `/products/getAll?limit=${limit}&page=${page}`,
      "GET",
      null
    );

    return response;
  } catch {
    return {
      errors: "Algo salio mal, intente nuevamente",
    };
  }
};
