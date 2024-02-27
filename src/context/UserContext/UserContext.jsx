import { createContext, useContext, useState, useEffect } from "react";
import { UsersService } from "../../services/user/user";

export const UserContext = createContext();

const usersService = new UsersService();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const [message, setMessage] = useState(null);

  const [token, setToken] = useState(null);

  const [id, setId] = useState(null);

  const register = async (user, confirm_password) => {

    setLoading(true);

    try {

      if (confirm_password !== user.password) {
        throw new Error({
          error: `Las contraseñas no coinciden`,
        });
      }

      const response = await usersService.register(user);

      setMessage(response.message);

    } catch (error) {

      console.log(`Error en UserProvider: ${error}`)

      setError(error);

      throw new Error(error);

    } finally {

      setLoading(false);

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
