import { Backdrop, CircularProgress } from "@mui/material";
import React, { useContext, useState } from "react";
import BasicButton from "../../components/core/Button/BasicButton";
import logo from "../../../public/assets/imgs/logoEjemplo_coloreado.png";
import { UserContext } from "../../context/UserContext/UserContext";
import { Slide, toast } from "react-toastify";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BackButton from "../../components/core/Button/BackButton.jsx";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  validateUserLogin,
  validateUserRegistration,
} from "../../utilities/Validation/inputValidation.js";
import { SessionContext } from "../../context/SessionContext/SessionContext.jsx";
import LoginImg from "../../../public/assets/imgs/LoginRegister/acta.plus-6.jpg";
const PaginaInicioSesionRegistro = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const isRegistering = location.state || false;

  const { register, login } = useContext(UserContext);

  const { updateSession } = useContext(SessionContext);

  const [isLoading, setIsLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(isRegistering || false);

  const handleShowRegister = () => {
    setShowRegister(!showRegister);
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const [userToRegister, setUserToRegister] = useState({
    email: "",
    password: "",
    confirm_password: "",
    first_name: "",
    last_name: "",
  });

  const [userToLogin, setUserToLogin] = useState({
    email: "",
    password: "",
  });

  const handleLoginAndRegister = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    if (!showRegister) {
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
              navigate("/");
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
    } else {
      const errorMessage = validateUserRegistration(userToRegister);
      if (errorMessage) {
        toast.error(errorMessage);
        setIsLoading(false);
      } else {
        register(userToRegister)
          .then((res) => {
            if (!res.errors) {
              toast.success(res.message);
              handleShowRegister();
              setUserToRegister({
                email: "",
                password: "",
                confirm_password: "",
                first_name: "",
                last_name: "",
              });
              setConfirm_password("");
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
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const toggleRepeatPasswordVisibility = () => {
    setShowRepeatPassword((prevShowRepeatPassword) => !prevShowRepeatPassword);
  };

  const handleOnChange = (e) => {
    if (!showRegister) {
      setUserToLogin({ ...userToLogin, [e.target.name]: e.target.value });
    } else {
      if (e.target.name === "confirm_password") {
        // Validar longitud máxima de 50 caracteres para la contraseña de confirmación
        if (e.target.value.length <= 50) {
          setUserToRegister({
            ...userToRegister,
            [e.target.name]: e.target.value,
          });
        }
      } else if (e.target.name === "password") {
        // Validar longitud máxima de 50 caracteres para la contraseña
        if (e.target.value.length <= 50) {
          setUserToRegister({
            ...userToRegister,
            [e.target.name]: e.target.value,
          });
        }
      } else if (e.target.name === "email") {
        // Validar longitud máxima de 50 caracteres para el correo electrónico
        if (e.target.value.length <= 50) {
          setUserToRegister({
            ...userToRegister,
            [e.target.name]: e.target.value.toLowerCase(),
          });
        }
      } else if (
        e.target.name === "first_name" ||
        e.target.name === "last_name"
      ) {
        // Validar solo letras y espacios en blanco para nombre y apellido
        if (/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/.test(e.target.value)) {
          // Validar longitud máxima de 50 caracteres para nombre y apellido
          if (e.target.value.length <= 50) {
            setUserToRegister({
              ...userToRegister,
              [e.target.name]:
                e.target.value.charAt(0).toUpperCase() +
                e.target.value.slice(1),
            });
          }
        }
      } else {
        setUserToRegister({
          ...userToRegister,
          [e.target.name]: e.target.value,
        });
      }
    }
  };

  return (
    <motion.section
      className="flex flex-col md:flex-row  h-screen relative overflow-x-hidden overflow-y-scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <div className="bg-indigo-600 hidden md:block md:w-1/2 xl:w-2/3 h-screen">
        <img
          src={LoginImg}
          alt=""
          className="w-full h-full  object-cover"
        />
      </div>

      <div
        className="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:w-1/2 xl:w-1/3 h-full px-6 lg:px-16 xl:px-12
            flex items-center justify-center"
      >
        <div className="w-full h-100">
          <BackButton where="top-right" />

          <img src={logo} className="w-3/4 xl:w-2/3 mx-auto"></img>
          <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">
            Inicia sesión en tu cuenta
          </h1>

          <form className="mt-6" action="#" method="POST">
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
              <div className="relative group">
                {" "}
                <input
                  type={showPassword ? "text" : "password"}
                  value={userToLogin.password}
                  onChange={handleOnChange}
                  name="password"
                  id=""
                  placeholder="Ingrese la contraseña"
                  minLength="6"
                  className="group w-full px-4 py-3 rounded-lg bg-gray-200  border-2 focus:border-black
                      focus:bg-white focus:outline-none"
                />
                <button
                  onClick={togglePasswordVisibility}
                  className="absolute top-1/2 -translate-y-1/2 right-4 bg-gray-200 group-focus:bg-white  z-10"
                  size="sm"
                  type="button"
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>{" "}
              </div>
            </div>

            <div className="text-right mt-2">
              <Link
                to={"/olvidar/contraseña"}
                className="text-sm font-semibold text-gray-700 hover:text-black focus:text-black"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <div onClick={handleLoginAndRegister} className="w-full mt-5 ">
              <BasicButton
                full
                title={" Iniciar sesión"}
                fullWidth
                type="submit"
                className=""
              ></BasicButton>
            </div>
          </form>

          <hr className="my-6 border-gray-300 w-full" />

          {/* <button
          {/* <button
            type="button"
            className="w-full block bg-white hover:bg-black hover:text-white transition duration-500 focus:bg-gray-100 text-gray-900 font-semibold  px-4 py-3 border-2 border-gray-300"
          >
            <div className="flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                className="w-6 h-6"
                viewBox="0 0 48 48"
              >
                <defs>
                  <path
                    id="a"
                    d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"
                  />
                </defs>
                <clipPath id="b">
                  <use xlinkHref="#a" overflow="visible" />
                </clipPath>
                <path clipPath="url(#b)" fill="#FBBC05" d="M0 37V11l17 13z" />
                <path
                  clipPath="url(#b)"
                  fill="#EA4335"
                  d="M0 11l17 13 7-6.1L48 14V0H0z"
                />
                <path
                  clipPath="url(#b)"
                  fill="#34A853"
                  d="M0 37l30-23 7.9 1L48 0v48H0z"
                />
                <path
                  clipPath="url(#b)"
                  fill="#4285F4"
                  d="M48 48L17 24l-4-3 35-10z"
                />
              </svg>
              <span className="ml-4">Iniciar sesión con Google</span>
            </div>
          </button> */}

          <p className="mt-8">
            ¿Necesitas una cuenta?{" "}
            <a
              onClick={handleShowRegister}
              className=" cursor-pointer text-blue-600 hover:text-blue-900 font-semibold"
            >
              Crea una cuenta
            </a>
          </p>
        </div>
      </div>

      {/*  -------------------------------- Registro --------------------------------  */}
      <div
        className={`${
          showRegister ? "translate-x-0" : "translate-x-full"
        } absolute right-0 transition duration-500 bg-white sm  w-full md:max-w-md lg:max-w-full md:mx-auto md:w-1/2 xl:w-1/3 h-full px-6 lg:px-16 xl:px-12
        flex items-center justify-center`}
      >
        <div className="w-full h-100">
          <img src={logo} className="w-3/4 xl:w-2/3 mx-auto"></img>
          <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">
            Registarse
          </h1>

          <form className="mt-6">
            <div className="mt-4">
              <label className="block text-gray-700">Nombre/s</label>
              <input
                type="text"
                value={userToRegister.first_name}
                onChange={handleOnChange}
                name="first_name"
                id=""
                placeholder="Ingrese tu/s nombre/s"
                className="w-full px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none"
                autoComplete
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">Apellido/s</label>
              <input
                type="text"
                name="last_name"
                value={userToRegister.last_name}
                onChange={handleOnChange}
                id=""
                placeholder="Ingrese tu/s apellido/s"
                className="w-full px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none"
                autoComplete
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">
                Dirección de correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={userToRegister.email}
                onChange={handleOnChange}
                id=""
                placeholder="Ingrese la dirección de correo electrónico"
                className="w-full px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none"
                autoComplete
              />
            </div>

            <div className="mt-4 relative">
              <label className="block text-gray-700 mb-2">Contraseña</label>
              <div className="relative">
                <input
                  value={userToRegister.password}
                  onChange={handleOnChange}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id=""
                  placeholder="Ingrese la contraseña"
                  minLength="6"
                  className="w-full px-4 py-3 rounded-lg bg-gray-200 border-2 focus:border-black
                   focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute top-1/2 -translate-y-1/2 right-4 bg-white z-10"
                  size="sm"
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>

            <div className="mt-4 ">
              <label className="block text-gray-700 mb-2">
                Repetir Contraseña
              </label>
              <div className="relative">
                <input
                  type={showRepeatPassword ? "text" : "password"}
                  name="confirm_password"
                  value={userToRegister.confirm_password}
                  onChange={handleOnChange}
                  id=""
                  placeholder="Ingrese la contraseña"
                  minLength="6"
                  className="w-full px-4 py-3 rounded-lg bg-gray-200  border-2 focus:border-black
                   focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={toggleRepeatPasswordVisibility}
                  className="absolute top-1/2 -translate-y-1/2 right-4 bg-white z-10  "
                  size="sm"
                >
                  {showRepeatPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>
            <div onClick={handleLoginAndRegister} className="w-full mt-5">
              <BasicButton
                full
                title={"Registrarse"}
                fullWidth
                type="submit"
                className=""
              ></BasicButton>
            </div>
          </form>

          <hr className="my-6 border-gray-300 w-full" />

          <p className="mt-8">
            ¿Ya tienes una cuenta?{" "}
            <a
              onClick={handleShowRegister}
              className="text-blue-600 hover:text-blue-900 font-semibold cursor-pointer"
            >
              Ingresar
            </a>
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default PaginaInicioSesionRegistro;
