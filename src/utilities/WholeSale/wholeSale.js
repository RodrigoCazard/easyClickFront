import { toast } from "react-toastify";
import { globalFetch } from "../../hooks/useFetch/useFetch";
const url = import.meta.env.VITE_APP_API_URL_PROD;
export const sendWholeSale = async (wholeSale) => {
  try {
    const res = await globalFetch(
      `${url}/users/sendWholeSales`,
      "POST",
      null,
      wholeSale
    );
    console.log(res);
    toast.success(res.message);
  } catch (error) {
    console.error(error);
  }
};
