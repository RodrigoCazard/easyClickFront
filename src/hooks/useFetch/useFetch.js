/* export const fetchProducts = async (sId, limit, page) => {

      try {

            const response = sId ? await fetch(`https://pfalvarez-production.up.railway.app/api/products?limit=${limit !== 0 ? limit : 100}&page=${page !== 0 ? page : 1}&query=${sId}`, {
                  method: 'GET',
                  credentials: 'include'
            }) : await fetch('https://pfalvarez-production.up.railway.app/api/products', {
                  method: 'GET',
                  credentials: 'include'
            });

            const products = await response.json();

            if (response.ok) {
                  return products;

            } else {

                  console.log(products.message)

                  throw new Error(products.message);

            }

      } catch (error) {


            console.error(error)

            return error;

      }

}; */

export const globalFetch = async (ENDPOINT, METHOD, TOKEN, BODY) => {
<<<<<<< HEAD
      const url =
            import.meta.env.VITE_APP_API_URL_DEV;
      try {
            const options = {
                  method: METHOD,
                  headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${TOKEN}`,
                  },
                  credentials: "include",
            };
=======
  const url = import.meta.env.VITE_APP_API_URL_DEV;
  try {
    const options = {
      method: METHOD,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      credentials: "include",
    };
>>>>>>> dcc15cfcd0c0c341575fca681bc16e6c68554531

            if (METHOD.toUpperCase() !== "GET" && BODY) {
                  options.body = JSON.stringify(BODY);
            }

            const response = await fetch(url + ENDPOINT, options);

            const data = await response.json();

            return data;
      } catch (error) {
            console.error(error);

            throw error;
      }
};