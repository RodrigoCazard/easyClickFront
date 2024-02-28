import React, { useState } from 'react'

import { UserContext } from "../../../context/UserContext/UserContext";

const Test = () => {

      const [user, setUser] = useState({
            first_name: "",
            last_name: "",
            email: "",
            password: "",
      })

      const { register, loading, error, message } = useContext(UserContext);

      const handleRegister = async () => {
            console.log(user);
            try {
                  const res = await register(user, confirm_password);

                  console.log("Respuesta en Try de try catch en componente");
                  console.log(res);
            } catch (err) {
                  console.log("Error en Catch de try catch en componente");
                  console.log(err.toString());
            } finally {
                  console.log("Mensaje en Finally de try catch en componente");
                  console.log(message);
                  console.log("Error en Finally de try catch en componente");
                  console.log(error);
                  setConfirm_password("");
                  setUser({
                        email: "",
                        password: "",
                        first_name: "",
                        last_name: "",
                  });
            }
      };

      const handleSubmit = (e) => {

            e.preventDefault();

            handleRegister();

      }

      return (
            <form>

                  <input type="text" placeholder="First Name" value={user.first_name} onChange={(e) => setUser({ ...user, first_name: e.target.value })} />
                  <input type="text" placeholder="Last Name" value={user.last_name} onChange={(e) => setUser({ ...user, last_name: e.target.value })} />
                  <input type="email" placeholder="Email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
                  <input type="password" placeholder="Password" value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} />

                  <button onClick={handleSubmit}>Register</button>

            </form>
      )
}

export default Test