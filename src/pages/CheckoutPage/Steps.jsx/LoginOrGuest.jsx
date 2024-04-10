import React, { useContext, useState } from "react";
import { TextField } from "../../../components/core/Input/TextField";
import { toast } from "react-toastify";
import { validateUserLogin } from "../../../utilities/Validation/inputValidation";
import { SessionContext } from "../../../context/SessionContext/SessionContext";
import { UserContext } from "../../../context/UserContext/UserContext";
import { Backdrop, CircularProgress } from "@mui/material";
import BasicButton from "../../../components/core/Button/BasicButton";

export const LoginOrGuest = ({ handleStep }) => {
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(UserContext);

  const { updateSession } = useContext(SessionContext);

  const [userToLogin, setUserToLogin] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleOnChange = (e) => {
    setUserToLogin({ ...userToLogin, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    setIsLoading(true);
    e.preventDefault();

    const errorMessage = validateUserLogin(userToLogin);
    if (errorMessage) {
      toast.error(errorMessage);
      setIsLoading(false);
    } else {
      setUserToLogin({
        email: userToLogin.email.toLowerCase(),
        password: userToLogin.password,
      });

      login(userToLogin)
        .then((res) => {
          if (!res.errors) {
            updateSession((res) => console.log(res));
            toast.success(res.message);

            setUserToLogin({
              email: "",
              password: "",
            });
          } else {
            if (Array.isArray(res.errors)) {
              res.errors.map((error) => {
                toast.error(error);
              });
            } else toast.error(res.errors);
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };

  return (
    <>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}

      <form className=" px-20">
        <h1 className="text-xl md:text-2xl font-bold leading-tight  mb-6">
          Inicia sesión en tu cuenta
        </h1>
        <div>
          <label className="block text-gray-700">
            Dirección de correo electrónico
          </label>
          <input
            type="email"
            name="email"
            id=""
            value={userToLogin.email}
            onChange={handleOnChange}
            placeholder="Ingrese la dirección de correo electrónico"
            className="w-full px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none"
            autoComplete
          />
        </div>
        <div className="mt-4 relative">
          <label className="block text-gray-700 mb-2">Contraseña</label>
          <div className="relative">
            {" "}
            <input
              type={showPassword ? "text" : "password"}
              value={userToLogin.password}
              onChange={handleOnChange}
              name="password"
              id=""
              placeholder="Ingrese la contraseña"
              minLength="6"
              className="w-full px-4 py-3 rounded-lg bg-gray-200  border-2 focus:border-black
                    focus:bg-white focus:outline-none"
            />
            <button
              onClick={togglePasswordVisibility}
              className="absolute top-1/2 -translate-y-1/2 right-4"
              size="sm"
              type="button"
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>{" "}
          </div>
        </div>
        <div className="text-right mt-2">
          <a
            href="#"
            className="text-sm font-semibold text-gray-700 hover:text-black focus:text-black"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>
        <div className="w-full mt-5 ">
          <BasicButton
            full
            onClick={handleLogin}
            title={" Iniciar sesión"}
            fullWidth
            type="submit"
            className=""
          ></BasicButton>
        </div>
        <p className="text-center my-5">o</p>
        <div className="w-full  " onClick={() => handleStep(1)}>
          <BasicButton
            variant={"primary"}
            full
            title={"Continue como invitado"}
            fullWidth
            type="submit"
            className=""
          ></BasicButton>
        </div>
      </form>
    </>
  );
};
