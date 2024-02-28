import React, { useState, useContext, useEffect } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
const Login = () => {
  const { login, loading, error, message, currentUser, id, token } =
    useContext(UserContext);

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [isLogging, setIsLogging] = useState(false);

  useEffect(() => {
    message && console.log(message) && setIsLogging(false);

    error && console.log(error) && setIsLogging(false);

    currentUser && console.log(currentUser) && setIsLogging(false);

    id && console.log(id) && setIsLogging(false);

    token && console.log(token) && setIsLogging(false);
  }, [isLogging, message, error, currentUser, id, token]);

  const handleForm = (e) => {
    e.preventDefault();

    login(user)
      .then(() => {})
      .finally(() => {
        setIsLogging(true);
      });
  };

  const handleChange = (e) => {
    let value = e.target.value;

    const values = { [e.target.name]: value };

    setUser({ ...user, ...values });
  };

  return (
    <>
      <h2>Login</h2>

      <form onSubmit={handleForm}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          placeholder="Contraseña"
          name="password"
          onChange={handleChange}
        />

        <button type="submit">Inciar sesión</button>
      </form>
    </>
  );
};

export default Login;
