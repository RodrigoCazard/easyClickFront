import { createContext, useEffect, useState } from "react";

import { fetchUser } from "../../hooks/useFetch/useFetch";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const [shipping_addresses, setShipping_address] = useState(null);

  const [billing_address, setBilling_address] = useState(null);

  const register = async (userData, confirm_password) => {
    if (userData.password !== confirm_password) {
      return {
        message: "Validation error",
        errors: "Las contraseñas no coinciden",
      };
    }

    const userToRegister = {
      email: userData.email,
      password: userData.password,
      first_name: userData.first_name,
      last_name: userData.last_name,
    };
    try {
      const response = await fetchUser(
        "https://test-deploy-front-inky.vercel.app/api/users/register",
        "POST",
        null,
        userToRegister
      );
      console.log(response);

      if (response.statusCode === 200 || response.statusCode === 201) {
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch {
      return {
        errors: "Algo salio mal, intente nuevamente",
      };
    }
  };

  const login = async (userData) => {
    try {
      const response = await fetchUser(
        "https://test-deploy-front-inky.vercel.app/api/users/login",
        "POST",
        null,
        userData
      );
      console.log(response);

      if (response.statusCode === 200 || response.statusCode === 201) {
        const payload = response.payload;
        const user = payload.user;
        setCurrentUser(user);
        setId(user._id);
        setToken(payload.token);

        setShipping_address(user.shipping_addresses);
        setBilling_address(user.billing_address[0]);
        return { message: response.message };
      } else {
        return {
          message: response.message,
          errors: response.errors,
        };
      }
    } catch {
      return {
        errors: "Algo salio mal, intente nuevamente",
      };
    }
  };

  // const checkSession = async () => {
  //   const response = await fetchUser(
  //     "https://test-deploy-front-inky.vercel.app/api/users/checkSession",
  //     "GET"
  //   );

  //   console.log(response);

  //   if (response.statusCode === 200 || response.statusCode === 201) {
  //     const payload = response.payload;

  //     const user = payload.user;

  //     setCurrentUser(user);

  //     setId(user._id);

  //     setToken(payload.token);

  //     setShipping_address(user.shipping_addresses);

  //     setBilling_address(user.billing_address[0]);

  //     setMessage(response.message);

  //     setError(null);
  //   } else {
  //     setError(response.errors);

  //     setMessage(response.message);
  //   }

  //   setLoading(false);
  // };

  // const addShippingAddress = async (addressData) => {
  //   addressData = {
  //     ...addressData,
  //     type: "shipping",
  //   };

  //   const response = await fetchUser(
  //     "https://test-deploy-front-inky.vercel.app/api/users/updateOne/add/shipping_addresses",
  //     "PUT",
  //     token,
  //     addressData
  //   );

  //   console.log(response);

  //   if (response.statusCode === 200 || response.statusCode === 201) {
  //     const user = response.payload;

  //     const shipping_addresses = user.shipping_addresses;

  //     setShipping_address(shipping_addresses);

  //     setCurrentUser(user);
  //     setMessage(response.message);
  //     setError(null);
  //   } else {
  //     setError(response.errors);
  //     setMessage(response.message);
  //   }
  // };

  // const addBillingAddress = async (addressData) => {
  //   addressData = {
  //     ...addressData,
  //     type: "billing",
  //   };

  //   const response = await fetchUser(
  //     "https://test-deploy-front-inky.vercel.app/api/users/updateOne/add/billing_address",
  //     "PUT",
  //     token,
  //     addressData
  //   );

  //   console.log(response);

  //   if (response.statusCode === 200 || response.statusCode === 201) {
  //     const user = response.payload;

  //     const billing_address = user.billing_address;

  //     setBilling_address(billing_address[0]);

  //     setCurrentUser(user);
  //     setMessage(response.message);
  //     setError(null);
  //   } else {
  //     setError(response.errors);
  //     setMessage(response.message);
  //   }
  // };

  // const deleteAddress = async (addressType, addressId) => {
  //   const response = await fetchUser(
  //     `https://test-deploy-front-inky.vercel.app/api/users/updateOne/delete/${addressType}/${addressId}`,
  //     "PUT",
  //     token,
  //     null
  //   );

  //   console.log(response);

  //   if (response.statusCode === 200 || response.statusCode === 201) {
  //     const user = response.payload;

  //     if (addressType === "shipping") {
  //       const shipping_addresses = user.shipping_addresses;

  //       setShipping_address(shipping_addresses);

  //       setCurrentUser(user);

  //       setMessage(response.message);

  //       setError(null);
  //     }

  //     if (addressType === "billing") {
  //       setBilling_address(null);

  //       setCurrentUser(user);
  //       setMessage(response.message);
  //       setError(null);
  //     }
  //   } else {
  //     setError(response.errors);
  //     setMessage(response.message);
  //   }
  // };

  const logout = async () => {
    setCurrentUser(null);
    setToken(null);
    setId(null);
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,

        token,
        logout,
        id,
        register,
        login,
        // checkSession,
        // addShippingAddress,
        // shipping_addresses,
        //  addBillingAddress,
        // billing_address,
        // deleteAddress,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
