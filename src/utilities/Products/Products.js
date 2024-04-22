import { globalFetch } from "../../hooks/useFetch/useFetch";

export const getAllProducts = async (
  limit,
  page,
  categoryId,
  categoryName,
  filter,
  search
) => {
  try {
    const newColors = filter?.color?.toString() || "";

    const newSizes = filter?.size?.toString() || "";
    const newNews = filter?.news?.length || "";

    const newSales = filter?.sales?.length || "";
    const newMinPrice = filter?.minPrice || "";
    const newMaxPrice = filter?.maxPrice || "";
    const newSort = filter?.sort || "";
    const newSearch = !search ? "" : search;
    const newCategoryName = categoryName?.split(" ").join("_") || "";

    const response = await globalFetch(
      `/products/getAll?limit=${limit}&page=${page}&categoryId=${categoryId}&categoryName=${newCategoryName}&color=${newColors}&size=${newSizes}&price=${newMinPrice}-${newMaxPrice}&sort=${newSort}&news=${newNews}&sales=${newSales}&search=${newSearch}`,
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
