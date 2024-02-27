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

export const fetchUsers = async (params, method, body) => {
  const URL =
    "https://e-commerce-backend-example-production.up.railway.app/api/users/register";

  try {
    const response = await fetch(`${URL}?${params}`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...body,
      }),
    });

    const formattedResponse = await response.json();

    if (formattedResponse.statusCode !== 200) {
      throw new Error({
        ...formattedResponse,
      });
    }

    return formattedResponse;
  } catch (error) {
    throw new Error(error);
  }
};
