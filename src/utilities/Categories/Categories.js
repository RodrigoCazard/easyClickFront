import { globalFetch } from "../../hooks/useFetch/useFetch";

export const getAllParents = async () => {
  try {
    const response = await globalFetch(
      `/categories/getAll/parents`,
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

export const getChildrens = async (parentName, parentId) => {
  try {
    const response = await globalFetch(
      `/categories/getAll/childrens?categoryId=${parentId}&categoryName=${parentName}`,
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
