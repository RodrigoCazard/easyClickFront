import { createContext, useEffect, useState } from "react";

import { fetchUser } from "../../hooks/useFetch/useFetch";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const [message, setMessage] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const [shipping_addresses, setShipping_address] = useState(null);

  const [shipping_addressesIds, setShipping_addressesIds] = useState(null);

  const [shipping_addressesToShow, setShipping_addressesToShow] =
    useState(null);

  const [billing_address, setBilling_address] = useState(null);

  const register = async (userData) => {

    const userToRegister = {
      email: userData.email,
      password: userData.password,
      first_name: userData.first_name,
      last_name: userData.last_name,
    }

    const response = await fetchUser(
      "https://e-commerce-backend-example-production.up.railway.app/api/users/register",
      "POST",
      null,
      userToRegister
    );
    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      setMessage(response.message);
      setError(null);
    } else {
      setError(response.errors);
      setMessage(response.message);
    }
  };

  const login = async (userData) => {
    const response = await fetchUser(
      "https://e-commerce-backend-example-production.up.railway.app/api/users/login",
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
      setMessage(response.message);
      setError(null);
    } else {
      setError(response.errors);
      setMessage(response.message);
    }
  };

  const addShippingAddress = async (addressData) => {
    addressData = {
      ...addressData,
      type: "shipping",
    };

    const response = await fetchUser(
      "https://e-commerce-backend-example-production.up.railway.app/api/users/updateOne/add/shipping_addresses",
      "PUT",
      token,
      addressData
    );

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      const user = response.payload;

      const shipping_addresses = user.shipping_addresses;

      const shipping_addressesIds = shipping_addresses.map(
        (address) => address._id
      );

      const shipping_addressesToShow = shipping_addresses.map(
        (address) => address.address
      );

      setShipping_address(shipping_addresses);

      setShipping_addressesIds(shipping_addressesIds);

      setShipping_addressesToShow(shipping_addressesToShow);

      setCurrentUser(user);
      setMessage(response.message);
      setError(null);
    } else {
      setError(response.errors);
      setMessage(response.message);
    }
  };

  const addBillingAddress = async (addressData) => {

    addressData = {
      ...addressData,
      type: "billing",
    };

    const response = await fetchUser(
      "https://e-commerce-backend-example-production.up.railway.app/api/users/updateOne/add/billing_address",
      "PUT",
      token,
      addressData
    );

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {

      const user = response.payload;

      const billing_address = user.billing_addresses;

      setBilling_address(billing_address);

      setCurrentUser(user);
      setMessage(response.message);
      setError(null);

    } else {

      setError(response.errors);
      setMessage(response.message);

    }

  }

  const deleteAddress = async (addressType, addressId) => {


    const response = await fetchUser(
      `https://e-commerce-backend-example-production.up.railway.app/api/users/updateOne/delete/${addressType}/${addressId}`,
      "PUT",
      token,
      null
    );

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {

      const user = response.payload;

      if (addressType === "shipping_addresses") {

        const shipping_addresses = user.shipping_addresses;

        const shipping_addressesIds = shipping_addresses.map(
          (address) => address._id
        );

        const shipping_addressesToShow = shipping_addresses.map(
          (address) => address.address
        );

        setShipping_address(shipping_addresses);

        setShipping_addressesIds(shipping_addressesIds);

        setShipping_addressesToShow(shipping_addressesToShow);

      }

      if (addressType === "billing_address") {

        const billing_address = user.billing_addresses;

        setBilling_address(billing_address);

      }

      setCurrentUser(user);
      setMessage(response.message);
      setError(null);

    } else {

      setError(response.errors);
      setMessage(response.message);

    }


  }

  const logout = async () => {
    setError(null);
    setMessage(null);
    setCurrentUser(null);
    setToken(null);
    setId(null);
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        loading,
        error,
        message,
        token,
        logout,
        id,
        register,
        login,
        addShippingAddress,
        shipping_addresses,
        shipping_addressesIds,
        shipping_addressesToShow,
        addBillingAddress,
        billing_address,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
