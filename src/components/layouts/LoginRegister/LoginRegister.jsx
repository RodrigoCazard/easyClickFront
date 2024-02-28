import React, { useState, useContext, useEffect } from "react";
import {
  Button,
  Dialog,
  Card,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
} from "@material-tailwind/react";

import { UserContext } from "../../../context/UserContext/UserContext";

const LoginRegister = ({ handleOpen, open }) => {
  const { register, login, loading, error, message, currentUser, id, token } = useContext(UserContext);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [confirm_password, setConfirm_password] = useState("");
  const [userToRegister, setUserToRegister] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  });

  const [userToLogin, setUserToLogin] = useState({
    email: "",
    password: "",
  });


  const [isRegister, setIsRegister] = useState(false);
  const [isLogging, setIsLogging] = useState(false);

  useEffect(() => {
    message && console.log(message) && setIsRegister(false);

    error && console.log(error) && setIsRegister(false);
  }, [isRegister, message, error]);

  useEffect(() => {
    message && console.log(message) && setIsLogging(false);

    error && console.log(error) && setIsLogging(false);

    currentUser && console.log(currentUser) && setIsLogging(false);

    id && console.log(id) && setIsLogging(false);

    token && console.log(token) && setIsLogging(false);
  }, [isLogging, message, error, currentUser, id, token]);

  const handleLoginAndRegister = async () => {

    if (isLogin) {

      setUserToLogin({
        email: userToLogin.email.toLowerCase(),
        password: userToLogin.password,
      })

      login(userToLogin)
        .then(() => { })
        .finally(() => {
          setIsRegister(true);
        });

    } else {

      register(userToRegister)
        .then(() => { })
        .finally(() => {
          setIsRegister(true);
        });

    }
  };

  const handleOnChange = (e) => {

    if (isLogin) {

      setUserToLogin({ ...userToLogin, [e.target.name]: e.target.value });

    } else {

      if (e.target.name === "confirm_password") {

        setConfirm_password(e.target.value);

      } else if (e.target.name === "email") {

        setUserToRegister({ ...userToRegister, [e.target.name]: e.target.value.toLowerCase() });

      } else if (e.target.name === "first_name" || e.target.name === "last_name") {

        // El nombre y apellido con la primera letra en mayúscula
        setUserToRegister({ ...userToRegister, [e.target.name]: e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1) });

      } else {

        setUserToRegister({ ...userToRegister, [e.target.name]: e.target.value });

      }

    }

  };

  const toggleForm = () => {
    setIsLogin((prevIsLogin) => !prevIsLogin);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const toggleRepeatPasswordVisibility = () => {
    setShowRepeatPassword((prevShowRepeatPassword) => !prevShowRepeatPassword);
  };

  return (
    <Dialog
      size="xs"
      open={open}
      handler={handleOpen}
      className="bg-transparent shadow-none "
    >
      <Card className="mx-auto w-full ">
        <CardBody className="flex flex-col gap-4 ">
          <Typography
            variant="h4"
            color="blue-gray"
            className="font-octarineBold"
          >
            {isLogin ? "Ingresar" : "Registrarse"}
          </Typography>
          <Typography
            className="mb-3 font-normal"
            variant="paragraph"
            color="gray"
          >
            {isLogin
              ? "Ingresa tu correo electrónico y contraseña para iniciar sesión."
              : "Crea tu cuenta."}
          </Typography>
          {!isLogin && (
            <>
              <Typography className="-mb-2" variant="h6">
                Nombre
              </Typography>
              <Input
                label="Nombre"
                size="lg"
                value={userToRegister.first_name}
                onChange={handleOnChange}
                name="first_name"
              />
              <Typography className="-mb-2" variant="h6">
                Apellido
              </Typography>
              <Input
                label="Apellido"
                size="lg"
                value={userToRegister.last_name}
                onChange={handleOnChange}
                name="last_name"
              />
            </>
          )}
          <Typography className="-mb-2" variant="h6">
            Tu Correo Electrónico
          </Typography>
          <Input
            label="Correo Electrónico"
            size="lg"
            value={isLogin ? userToLogin.email : userToRegister.email}
            onChange={handleOnChange}
            name="email"
          />
          <Typography className="-mb-2" variant="h6">
            Tu Contraseña
          </Typography>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={isLogin ? userToLogin.password : userToRegister.password}
              onChange={handleOnChange}
              label="Contraseña"
              size="lg"
              name="password"
            />
            <button
              onClick={togglePasswordVisibility}
              className="absolute top-1/2 -translate-y-1/2 right-4"
              size="sm"
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          {!isLogin && (
            <>
              <Typography className="-mb-2" variant="h6">
                Repite tu Contraseña
              </Typography>
              <div className="relative">
                <Input
                  type={showRepeatPassword ? "text" : "password"}
                  value={confirm_password}
                  onChange={handleOnChange}
                  label="Repetir Contraseña"
                  size="lg"
                  name="confirm_password"
                />
                <button
                  onClick={toggleRepeatPasswordVisibility}
                  className="absolute top-1/2 -translate-y-1/2 right-4"
                  size="sm"
                >
                  {showRepeatPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </>
          )}

          {isLogin && (
            <div className="-ml-2.5 -mt-3  flex align-center sm:justify-between flex-wrap justify-center">
              <Checkbox label="Recuérdame" />
              <button className="ml-3"> ¿Olvidaste tu contraseña?</button>
            </div>
          )}
        </CardBody>
        <CardFooter className="pt-0">
          <Button variant="gradient" onClick={handleLoginAndRegister} fullWidth>
            {loading
              ? "Cargando..."
              : isLogin
                ? "Iniciar Sesión"
                : "Registrarse"}
          </Button>
          <Typography variant="small" className="mt-4 flex text-center">
            {isLogin ? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
            <Typography
              as="a"
              href="#signup"
              variant="small"
              color="blue-gray"
              className="ml-1 font-bold text-nowrap"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleForm();
              }}
            >
              {isLogin ? "Regístrate" : "Inicia Sesión"}
            </Typography>
          </Typography>
        </CardFooter>
      </Card>
    </Dialog>
  );
};

export default LoginRegister;
