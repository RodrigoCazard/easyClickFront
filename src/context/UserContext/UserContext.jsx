import { createContext, useEffect, useState } from "react";

import { fetchUser } from "../../hooks/useFetch/useFetch";
import { toast } from "react-toastify";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const url = import.meta.env.VITE_APP_API_URL_PROD;

  const [currentUser, setCurrentUser] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const [shipping_addresses, setShipping_addresses] = useState(null);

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
        url + "/users/register",
        "POST",
        null,
        userToRegister
      );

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
    console.log(url);
    try {
      const response = await fetchUser(
        url + "/users/login",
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

        setShipping_addresses(user.shipping_addresses);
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

  const checkSession = async () => {
    const response = await fetchUser(url + "/users/checkSession", "GET");

    if (response.statusCode === 200 || response.statusCode === 201) {
      const payload = response.payload;

      const user = payload.user;

      setCurrentUser(user);

      setId(user._id);

      setToken(payload.token);

      setShipping_addresses(user.shipping_addresses);

      setBilling_address(user.billing_address[0]);
    }
  };

  const addShippingAddress = async (addressData) => {
    addressData = {
      ...addressData,
      type: "shipping",
    };

    const response = await fetchUser(
      `${url}/users/updateOne/add/shipping_addresses`,
      "PUT",
      token,
      addressData
    );

    if (response.statusCode === 200 || response.statusCode === 201) {
      const user = response.payload;

      const shipping_addresses = user.shipping_addresses;

      setShipping_addresses(shipping_addresses);

      setCurrentUser(user);
    }

    return response;
  };

  const addBillingAddress = async (addressData) => {
    addressData = {
      ...addressData,
      type: "billing",
    };

    const response = await fetchUser(
      `${url}/users/updateOne/add/billing_address`,
      "PUT",
      token,
      addressData
    );

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      const user = response.payload;

      const billing_address = user.billing_address;

      setBilling_address(billing_address[0]);

      setCurrentUser(user);
    }
  };

  const deleteAddress = async (addressType, addressId) => {
    const response = await fetchUser(
      `${url}/users/updateOne/delete/${addressType}/${addressId}`,
      "PUT",
      token,
      null
    );

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      const user = response.payload;

      if (addressType === "shipping") {
        const shipping_addresses = user.shipping_addresses;

        setShipping_addresses(shipping_addresses);

        setCurrentUser(user);
      }

      if (addressType === "billing") {
        setBilling_address(null);

        setCurrentUser(user);
      }
    }
  };

  const logout = async () => {
    const response = await fetchUser(`${url}/users/logout`, "GET");

    console.log(response);
    toast.success("Sesión cerrada correctamente");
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
        checkSession,
        addShippingAddress,
        shipping_addresses,
        addBillingAddress,
        billing_address,
        deleteAddress,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
