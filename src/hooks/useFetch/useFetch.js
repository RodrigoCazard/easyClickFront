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

export const fetchUsers = async (user) => {

  const URL =
    "http://localhost:3000/api/users/register";

  try {

    const response = await fetch(`${URL}`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    const formattedResponse = await response.json();

    console.log(formattedResponse);

    if (response.statusCode !== 200) {

      throw new Error(JSON.stringify(formattedResponse));

    }

    return formattedResponse;
  } catch (error) {

    console.error(error);

    throw error;

  }
};