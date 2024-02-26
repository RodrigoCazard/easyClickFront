import React, { useState } from "react";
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

const LoginRegister = ({ handleOpen, open }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLogin, setIsLogin] = useState(true); // Controla si es un formulario de inicio de sesión o registro
  const [repeatPassword, setRepeatPassword] = useState("");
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
      size="sm"
      open={open}
      handler={handleOpen}
      className="bg-transparent shadow-none"
    >
      <Card className="mx-auto w-full max-w-[28rem]">
        <CardBody className="flex flex-col gap-4">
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
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <Typography className="-mb-2" variant="h6">
                Apellido
              </Typography>
              <Input
                label="Apellido"
                size="lg"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </>
          )}
          <Typography className="-mb-2" variant="h6">
            Tu Correo Electrónico
          </Typography>
          <Input
            label="Correo Electrónico"
            size="lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Typography className="-mb-2" variant="h6">
            Tu Contraseña
          </Typography>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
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
          <Button variant="gradient" onClick={handleOpen} fullWidth>
            {isLogin ? "Iniciar Sesión" : "Registrarse"}
          </Button>
          <Typography variant="small" className="mt-4 flex text-center">
            {isLogin ? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
            <Typography
              as="a"
              href="#signup"
              variant="small"
              color="blue-gray"
              className="ml-1 font-bold text-nowrap"
              onClick={toggleForm}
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
