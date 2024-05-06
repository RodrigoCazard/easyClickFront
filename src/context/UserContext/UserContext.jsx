import { createContext, useContext, useEffect, useState } from "react";

import { globalFetch } from "../../hooks/useFetch/useFetch";
import { toast } from "react-toastify";
import { SessionContext } from "../SessionContext/SessionContext";
import { ConstructionOutlined, ElevatorSharp } from "@mui/icons-material";
import { Navigate, useNavigate } from "react-router-dom";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { updateSession } = useContext(SessionContext);

  const [currentUser, setCurrentUser] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const [shipping_addresses, setShipping_addresses] = useState(null);

  const [billing_address, setBilling_address] = useState(null);

  const [favoritesIds, setFavoritesIds] = useState([]);

  const register = async (userData) => {
    const userToRegister = {
      email: userData.email,
      password: userData.password,
      first_name: userData.first_name,
      last_name: userData.last_name,
      confirm_password: userData.confirm_password,
    };
    console.log(userToRegister);
    try {
      const response = await globalFetch(
        "/users/register",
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
    try {
      const response = await globalFetch(
        "/users/login",
        "POST",
        null,
        userData
      );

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

  const update = async (userData) => {
    try {
      const response = await globalFetch(
        "/users/updateOne/basicInfo",
        "PUT",
        token,
        userData
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        const payload = response.payload;

        setCurrentUser(payload);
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
    const response = await globalFetch("/users/checkSession", "GET");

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

    try {
      const response = await globalFetch(
        `/users/updateOne/add/shipping_addresses`,
        "PUT",
        token,
        addressData
      );

      const user = response.payload;

      const shipping_addresses = user.shipping_addresses;

      setShipping_addresses(shipping_addresses);

      setCurrentUser(user);

      toast.success("Dirección agregada correctamente");
    } catch (res) {
      toast.error("Error al agregar la dirección ");
    }
  };

  const addBillingAddress = async (addressData) => {
    addressData = {
      ...addressData,
      type: "billing",
    };

    try {
      const response = await globalFetch(
        `/users/updateOne/add/billing_address`,
        "PUT",
        token,
        addressData
      );

      const user = response.payload;

      const billing_address = user.billing_address;

      setBilling_address(billing_address);

      setCurrentUser(user);

      toast.success("Dirección agregada correctamente");
    } catch (res) {
      toast.error("Error al agregar la dirección ");
    }
  };

  const deleteAddress = async (addressType, addressId) => {
    const response = await globalFetch(
      `/users/updateOne/delete/${addressType}/${addressId}`,
      "PUT",
      token,
      null
    );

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

      return response;
    }
  };

  const logout = async () => {
    const response = await globalFetch(`/users/logout`, "GET");

    if (response.statusCode === 200 || response.statusCode === 201) {
      toast.success("Sesión cerrada correctamente");
      setFavoritesIds([]);
      setCurrentUser(null);
      setToken(null);
      setId(null);
      updateSession();
    }
  };

  const getFavorites = async (user_id) => {
    try {
      const response = await globalFetch(
        `/users/getFavorites`,
        "GET",
        token,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        return response;
      }
    } catch (res) {
      toast.error("Error al obtener favoritos");
    }
  };

  const addOrDeleteFavorite = async (productId) => {
    try {
      const response = await globalFetch(
        `/users/addOrDeleteFavorite?productId=${productId}`,
        "PUT",
        token,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
        return response;
      } else {
        console.log(response);
        toast.error("Error al agregar a favoritos");
      }
    } catch (res) {
      console.log(res);
    }
  };

  const getFavoritesIds = async () => {
    try {
      const response = await globalFetch(
        `/users/getFavoritesIds`,
        "GET",
        token,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setFavoritesIds(response.payload);
        return response;
      } else {
        console.log(response);
      }
    } catch (res) {
      console.log(res);
    }
  };

  const sendChangePassword = async () => {
    try {
      const response = await globalFetch(
        `/users/sendResetPassword`,
        "POST",
        null,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
      } else {
        toast.error(response.errors);
      }
    } catch (res) {
      console.log(res);
    }
  };

  const resetPassword = async (data) => {
    console.log(data);
    try {
      const response = await globalFetch(
        `/users/resetPassword`,
        "POST",
        null,
        data
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setFavoritesIds([]);
        setCurrentUser(null);
        setToken(null);
        setId(null);
        updateSession();
        return { code: 1, message: response.message };
      } else if (response.statusCode === 400) {
        return { code: 2, message: response.errors };
      } else {
        return { code: -1, message: response.errors };
      }
    } catch (res) {
      console.log(res);
    }
  };

  const sendChangeEmail = async () => {
    try {
      const response = await globalFetch(
        `/users/sendResetEmail`,
        "POST",
        null,
        null
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
      } else {
        toast.error(response.errors);
      }
    } catch (res) {
      console.log(res);
    }
  };

  const resetEmail = async (data) => {
    try {
      const response = await globalFetch(
        `/users/resetEmail`,
        "POST",
        null,
        data
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setFavoritesIds([]);
        setCurrentUser(null);
        setToken(null);
        setId(null);
        updateSession();
        return { code: 1, message: response.message };
      } else if (response.statusCode === 400) {
        return { code: 2, message: response.errors };
      } else {
        return { code: -1, message: response.errors };
      }
    } catch (res) {
      console.log(res);
    }
  };

  const sendForgotPassword = async (email) => {
    console.log(email);
    try {
      const response = await globalFetch(
        `/users/sendForgotPassword`,
        "POST",
        null,
        { email: email }
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
      } else {
        toast.error(response.errors);
      }
      return response;
    } catch (res) {
      console.log(res);
    }
  };
  const forgotPassword = async (data) => {
    try {
      const response = await globalFetch(
        `/users/forgotPassword`,
        "POST",
        null,
        data
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        return { code: 1, message: response.message };
      } else if (response.statusCode === 400) {
        return { code: 2, message: response.errors };
      } else {
        return { code: -1, message: response.errors };
      }
    } catch (res) {
      console.log(res);
    }
  };
  return (
    <UserContext.Provider
      value={{
        forgotPassword,
        sendForgotPassword,
        sendChangeEmail,
        resetEmail,
        resetPassword,
        sendChangePassword,
        favoritesIds,
        getFavoritesIds,
        getFavorites,
        addOrDeleteFavorite,
        currentUser,
        update,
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
