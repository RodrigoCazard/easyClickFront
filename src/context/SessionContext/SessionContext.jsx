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
      getSession().then((res) => console.log(res));
    }

    return response;
  };

  const getSession = async () => {
    const response = await globalFetch(`/sessions/getSession`, "GET");

    if (response.statusCode === 200 || response.statusCode === 201) {
      getCart().then((res) => console.log(res));
    }

    return response;
  };

  const updateSession = async () => {
    const response = await globalFetch(`/sessions/updateSession`, "PUT");

    console.log(response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      return true;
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
        updateSession
        createSession,
        getSession,
        deleteSession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};
