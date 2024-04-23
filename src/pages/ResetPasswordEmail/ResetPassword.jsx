import React, { useContext, useEffect, useState } from "react";
import { TextField } from "../../components/core/Input/TextField";
import BasicButton from "../../components/core/Button/BasicButton";
import { Backdrop, CircularProgress } from "@mui/material";
import { UserContext } from "../../context/UserContext/UserContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ResetPassword = ({ keyId }) => {
  console.log(keyId);
  const [isLoading, setIsLoading] = useState(false);

  const { resetPassword } = useContext(UserContext);

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const [passwordChange, setPasswordChange] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    key: keyId || "",
  });

  const toggleVisibility = (field) => {
    if (field === "password") {
      setShowOldPassword((prevShowPassword) => !prevShowPassword);
    } else if (field === "newPassword") {
      setShowNewPassword((prevShowRepeatPassword) => !prevShowRepeatPassword);
    } else if (field === "confirmNewPassword") {
      setShowRepeatPassword(
        (prevShowRepeatPassword) => !prevShowRepeatPassword
      );
    }
  };

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setPasswordChange((prevPasswordChange) => ({
      ...prevPasswordChange,
      [name]: value,
    }));
  };

  const navigate = useNavigate();

  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {}, [isComplete]);

  const handleChangePassword = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    resetPassword(passwordChange)
      .then((res) => {
        if (res.code === 1) {
          setIsComplete(true);
        } else if (res.code === 2) {
          res.message.map((error) => toast.error(error));
        } else {
          navigate("/perfil");
          toast.error(
            "Hubo un error, solicite nuevamente el cambio de contraseña"
          );
        }
      })
      .finally(() => setIsLoading(false));
    console.log("Implementar lógica para cambiar la contraseña");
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
      {isComplete ? (
        <div>Completito</div>
      ) : (
        <form
          className="flex flex-col w-[600px] mx-auto mt-20"
          onSubmit={handleChangePassword}
        >
          <div className="relative">
            <TextField
              label={"Contraseña anterior"}
              name={"oldPassword"}
              type={showOldPassword ? "text" : "password"}
              value={passwordChange.oldPassword}
              onChange={handleOnChange}
              placeholder={"Ingrese tu contraseña anterior"}
            />
            <button
              onClick={() => toggleVisibility("password")}
              className="absolute top-1/2 -translate-y-1/2 right-4"
              size="sm"
              type="button"
            >
              {showOldPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          <div className="relative">
            <TextField
              label={"Nueva contraseña"}
              name={"newPassword"}
              type={showNewPassword ? "text" : "password"}
              value={passwordChange.newPassword}
              onChange={handleOnChange}
              placeholder={"Ingrese tu nueva contraseña"}
            />
            <button
              onClick={() => toggleVisibility("password")}
              className="absolute top-1/2 -translate-y-1/2 right-4"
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
              onChange={handleOnChange}
              placeholder={"Repite tu nueva contraseña"}
            />
            <button
              onClick={() => toggleVisibility("password")}
              className="absolute top-1/2 -translate-y-1/2 right-4"
              size="sm"
              type="button"
            >
              {showRepeatPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          <div className="mt-5">
            <BasicButton
              title={"Cambiar contraseña"}
              type="submit"
              full
              fullWidth
            />
          </div>
        </form>
      )}
    </>
  );
};

export default ResetPassword;
