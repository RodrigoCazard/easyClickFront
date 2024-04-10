import { createContext, useState, useContext } from "react";

import { globalFetch } from "../../hooks/useFetch/useFetch.js";
import { CartContext } from "../CartContext/Cartcontext.jsx";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const { getCart } = useContext(CartContext);

  const [session, setSession] = useState(null);

  const createSession = async () => {
    const response = await globalFetch(`/sessions/createSession`, "POST");

    if (response.statusCode === 200 || response.statusCode === 201) {
      setSession(response.payload);
      return { message: response.message };
    }
    consultSession().then((res) => console.log(res));
    return response;
  };

  const consultSession = async () => {
    try {
      const response = await globalFetch(`/sessions/consultCookie`, "GET");

      if (response.statusCode === 200 || response.statusCode === 201) {
        setSession(response.payload);
        return { message: response.message };
      }
      return {
        message: response.message,
        errors: response.errors,
      };
    } catch (error) {
      console.log(error);
    }
  };

  const getSession = async () => {
    const response = await globalFetch(`/sessions/getSession`, "GET");

    if (response.statusCode === 200 || response.statusCode === 201) {
      setSession(response.payload);
      return { message: response.message };
    }

    return response;
  };

  const updateSession = async () => {
    const response = await globalFetch(`/sessions/updateSession`, "PUT");

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      setSession(response.payload);
      return response;
    }

    return response;
  };

  const deleteSession = async () => {
    const response = await globalFetch(`/sessions/deleteSession`, "DELETE");

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      return true;
    }

    return response;
  };

  return (
    <SessionContext.Provider
      value={{
        session,
        consultSession,
        updateSession,
        createSession,
        getSession,
        deleteSession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};
