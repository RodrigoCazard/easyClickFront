import { globalFetch } from "../../hooks/useFetch/useFetch";

export const getAllProducts = async (limit, page, categoryId, categoryName) => {
  try {
    const response =
      categoryName || categoryId
        ? await globalFetch(
            `/products/getAll?limit=${limit}&page=${page}&category=${categoryId}&categoryName=${categoryName}`,
            "GET",
            null
          )
        : await globalFetch(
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

export const getAll = async (type) => {
  try {
    const response = await globalFetch(
      `/products/getAll/${type}`,
      "GET",
      null,
      null
    );

    return response;
  } catch {
    return {
      errors: "Algo salio mal, intente nuevamente",
    };
  }
};
