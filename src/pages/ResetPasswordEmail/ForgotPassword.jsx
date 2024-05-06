import React, { useContext, useState } from "react";
import BasicButton from "../../components/core/Button/BasicButton";
import { TextField } from "../../components/core/Input/TextField";
import { UserContext } from "../../context/UserContext/UserContext";
import { Backdrop, CircularProgress } from "@mui/material";
import ReactCodeInput from "react-code-input";
import { globalFetch } from "../../hooks/useFetch/useFetch";
import { toast } from "react-toastify";
import {
  validateEmail,
  validatePasswordAndConfirmPassword,
} from "../../utilities/Validation/inputValidation";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pageState, setPageState] = useState("idle");
  const [code, setCode] = useState("");

  const { sendForgotPassword, forgotPassword } = useContext(UserContext);

  const [passwordChange, setPasswordChange] = useState({
    newPassword: "",
    confirmNewPassword: "",
  });

  const handleOnChange = (e) => {
    const { value } = e.target;

    if (value.length <= 50) {
      setEmail(value);
    }
  };

  const navigate = useNavigate();
  const handleOnChangePassword = (e) => {
    const { name, value } = e.target;

    // Validar longitud máxima de 50 caracteres
    if (value.length <= 50) {
      setPasswordChange((prevPasswordChange) => ({
        ...prevPasswordChange,
        [name]: value,
      }));
    }
  };

  const changePassword = async () => {
    setIsLoading(true);
    const errorMessage = validatePasswordAndConfirmPassword(passwordChange);
    if (errorMessage) {
      toast.error(errorMessage);
      setIsLoading(false);
    } else {
      forgotPassword({ ...passwordChange, email, code })
        .then((res) => toast.success(res.message))
        .finally(() => {
          setIsLoading(false);
          navigate("/ingresar");
        });
    }
  };

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const toggleVisibility = (field) => {
    if (field === "newPassword") {
      setShowNewPassword((prevShowRepeatPassword) => !prevShowRepeatPassword);
    } else if (field === "confirmNewPassword") {
      setShowRepeatPassword(
        (prevShowRepeatPassword) => !prevShowRepeatPassword
      );
    }
  };

  const sendEmail = () => {
    setIsLoading(true);
    const errorMessage = validateEmail(email);
    if (errorMessage) {
      toast.error(errorMessage);
      setIsLoading(false);
    } else {
      sendForgotPassword(email)
        .then((res) => {
          if (res.statusCode !== 200) {
            toast.error(res.errors[0]);
          } else {
            setPageState("code");
          }
          console.log(res);
        })
        .finally(() => setIsLoading(false));
    }
  };
  const validateCode = async () => {
    try {
      const response = await globalFetch(`/users/validateCode`, "POST", null, {
        code: code,
        email: email,
      });
      if (response.statusCode !== 200) {
        response.errors.map((error) => {
          toast.error(error);
        });
      } else {
        toast.success(response.message);
        setPageState("codeValidated");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={isLoading}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <div className="flex flex-col w-[600px] mx-auto mt-20">
        {pageState === "idle" && (
          <>
            <div className="relative">
              <TextField
                label={"Correo electronico"}
                name={"email"}
                type={"email"}
                onChange={handleOnChange}
                placeholder={"Ingrese su correo electrónico"}
              />
            </div>

            <div className="mt-5" onClick={sendEmail}>
              <BasicButton
                title={"Recuperar contraseña"}
                type="submit"
                full
                fullWidth
              />
            </div>
          </>
        )}

        {pageState === "code" && (
          <>
            <div>
              <p className="text-center">
                Se ha enviado un código de verificación a tu correo electrónico
                para recuperar tu contraseña. Si no has recibido el correo
                electrónico en unos minutos, puedes hacer clic en el botón{" "}
                <span className="underline text-brown cursor-pointer ">
                  Reenviar
                </span>
                .
              </p>
            </div>
            <div className="flex justify-center mt-10 flex-col items-center">
              <h2 className="text-2xl mb-4">Codigo de verificacion:</h2>
              <ReactCodeInput
                type="number"
                fields={6}
                value={code}
                onChange={(value) => setCode(value)}
                inputStyle={{
                  fontFamily: "monospace",
                  margin: "4px",
                  MozAppearance: "textfield",
                  width: "40px",
                  borderRadius: "3px",
                  fontSize: "40px",
                  height: "50px",
                  paddingLeft: "7px",
                  border: "1px solid black",
                }}
              />
              <div className="mt-10" onClick={validateCode}>
                <BasicButton
                  title={"Validar código"}
                  full
                  variant={"primary"}
                />
              </div>
            </div>
          </>
        )}

        {pageState === "codeValidated" && (
          <>
            <div>
              <div className="relative">
                <TextField
                  label={"Nueva contraseña"}
                  name={"newPassword"}
                  type={showNewPassword ? "text" : "password"}
                  value={passwordChange.newPassword}
                  onChange={handleOnChangePassword}
                  placeholder={"Ingrese tu nueva contraseña"}
                />

                <button
                  onClick={() => toggleVisibility("newPassword")}
                  className="absolute top-2/3 -translate-y-1/2 right-4"
                  size="sm"
                  type="button"
                >
                  {showNewPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
              <div className="relative">
                <TextField
                  label={"Repetir nueva contraseña"}
                  name={"confirmNewPassword"}
                  type={showRepeatPassword ? "text" : "password"}
                  value={passwordChange.confirmNewPassword}
                  onChange={handleOnChangePassword}
                  placeholder={"Repite tu nueva contraseña"}
                />
                <button
                  onClick={() => toggleVisibility("confirmNewPassword")}
                  className="absolute top-2/3 -translate-y-1/2 right-4"
                  size="sm"
                  type="button"
                >
                  {showRepeatPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
              <div className="mt-5" onClick={changePassword}>
                <BasicButton
                  title={"Cambiar contraseña"}
                  type="submit"
                  full
                  fullWidth
                />
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ForgotPassword;
