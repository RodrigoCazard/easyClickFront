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

export const fetchRegister = async (user) => {
  try {
    const response = await fetch(
      "https://e-commerce-backend-example-production.up.railway.app/api/users/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...user,
        }),
        credentials: "include",
      }
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);

    throw error;
  }
};
