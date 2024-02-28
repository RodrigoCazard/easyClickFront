import React, { useState, useContext, useEffect } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
const Register = () => {
  const { register, loading, error, message } = useContext(UserContext);

  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [isRegister, setIsRegister] = useState(false);

  useEffect(() => {
    message && console.log(message) && setIsRegister(false);

    error && console.log(error) && setIsRegister(false);
  }, [isRegister, message, error]);

  const handleForm = (e) => {
    e.preventDefault();

    console.log("EL BOLUDO DE RODRI HIZO UN PULL MAL")

    register(user)
      .then(() => { })
      .finally(() => {
        setIsRegister(true);
      });
  };

  const handleChange = (e) => {
    let value = e.target.value;

    const values = { [e.target.name]: value };

    setUser({ ...user, ...values });
  };

  return (
    <>
      <h2>Register</h2>

      <form onSubmit={handleForm}>
        <label htmlFor="first_name">Nombre</label>
        <input
          type="text"
          placeholder="Nombre"
          name="first_name"
          onChange={handleChange}
        />

        <label htmlFor="last_name">Apellido</label>
        <input
          type="text"
          placeholder="Apellido"
          name="last_name"
          onChange={handleChange}
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          placeholder="Contraseña"
          name="password"
          onChange={handleChange}
        />

        <button type="submit">Registrarse</button>
      </form>
    </>
  );
};

export default Register;
