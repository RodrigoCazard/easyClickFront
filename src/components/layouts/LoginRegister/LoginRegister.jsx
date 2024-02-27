import React, { useState, useContext } from "react";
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
  const { register, loading, error, message } = useContext(UserContext);

  const [dialogSize, setDialogSize] = useState("xs");

  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  });

  const handleRegister = async () => {

    console.log(user);
<<<<<<< HEAD
    console.log(error);
    console.log(message);
=======

>>>>>>> 763a1876c392fb0cf0acfd4d12bd7f4df040b5a3
    try {

      const res = await register(user, confirm_password);

      console.log("Respuesta en Try de try catch en componente");
<<<<<<< HEAD
=======
      console.log(res);

>>>>>>> 763a1876c392fb0cf0acfd4d12bd7f4df040b5a3
    } catch (err) {

      console.log("Error en Catch de try catch en componente");
      console.log(err);

    } finally {

      console.log("Mensaje en Finally de try catch en componente");

      console.log("Error en Finally de try catch en componente");
<<<<<<< HEAD
=======
      console.log(error);
>>>>>>> 763a1876c392fb0cf0acfd4d12bd7f4df040b5a3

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
<<<<<<< HEAD
    e.preventDefault();

    handleRegister();
  };
=======

    e.preventDefault();

    handleRegister();

  }
>>>>>>> 763a1876c392fb0cf0acfd4d12bd7f4df040b5a3

  const [confirm_password, setConfirm_password] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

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
      size={isLogin ? "xs" : "xxl"}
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
                value={user.first_name}
                onChange={(e) =>
                  setUser((prevUser) => ({
                    ...prevUser,
                    first_name: e.target.value,
                  }))
                }
              />
              <Typography className="-mb-2" variant="h6">
                Apellido
              </Typography>
              <Input
                label="Apellido"
                size="lg"
                value={user.last_name}
                onChange={(e) =>
                  setUser((prevUser) => ({
                    ...prevUser,
                    last_name: e.target.value,
                  }))
                }
              />
            </>
          )}
          <Typography className="-mb-2" variant="h6">
            Tu Correo Electrónico
          </Typography>
          <Input
            label="Correo Electrónico"
            size="lg"
            value={user.email}
            onChange={(e) =>
              setUser((prevUser) => ({
                ...prevUser,
                email: e.target.value,
              }))
            }
          />
          <Typography className="-mb-2" variant="h6">
            Tu Contraseña
          </Typography>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={user.password}
              onChange={(e) =>
                setUser((prevUser) => ({
                  ...prevUser,
                  password: e.target.value,
                }))
              }
              label="Contraseña"
              size="lg"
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
                  onChange={(e) => setConfirm_password(e.target.value)}
                  label="Repetir Contraseña"
                  size="lg"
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
          <Button variant="gradient" onClick={handleSubmit} fullWidth>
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
