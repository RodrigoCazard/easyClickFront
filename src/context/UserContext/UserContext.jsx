import { createContext, useState } from "react";

import { fetchRegister } from "../../hooks/useFetch/useFetch";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const [message, setMessage] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const register = async (userData) => {
    const response = await fetchRegister(userData);
    console.log(response);


    if (response.statusCode === 200 || response.statusCode === 201) {
      setMessage(response.message);
      setError(null);
    } else {
      setError(response.errors);
      setMessage(response.message);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        error,
        message,
        token,
        id,
        register,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
