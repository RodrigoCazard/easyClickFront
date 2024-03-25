import { globalFetch } from "../../hooks/useFetch/useFetch";

export const getAllProducts = async (
  limit,
  page,
  categoryId,
  categoryName,
  filter
) => {
  try {
    const newColors = filter.color.toString();
    const newSizes = filter.size.toString();
    console.log(filter);
    const response =
      categoryName || categoryId
        ? await globalFetch(
            `/products/getAll?limit=${limit}&page=${page}&categoryId=${categoryId}&categoryName=${categoryName}&color=${newColors}&size=${newSizes}&price=${filter?.minPrice}-${filter?.maxPrice}&sort=${filter?.sort}&news=${filter?.news}&sales=${filter?.sales}`,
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
