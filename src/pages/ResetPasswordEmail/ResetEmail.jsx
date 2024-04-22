import React, { useContext, useState } from "react";
import { TextField } from "../../components/core/Input/TextField";
import BasicButton from "../../components/core/Button/BasicButton";
import { Backdrop, CircularProgress } from "@mui/material";
import { UserContext } from "../../context/UserContext/UserContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ResetEmail = ({ keyId }) => {
  console.log(keyId);
  const [isLoading, setIsLoading] = useState(false);

  const { resetPassword } = useContext(UserContext);

  const [emailChange, setEmailChange] = useState({
    password: "",
    newEmail: "",
    confirmNewEmail: "",
    key: keyId || "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setEmailChange((prevemailChange) => ({
      ...prevemailChange,
      [name]: value,
    }));
  };

  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    resetPassword(emailChange)
      .then((res) => {
        if (res.code === 1) {
          toast.success("Contraseña cambiada correctamente");
          navigate("/ingresar");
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
      <form
        className="flex flex-col w-[600px] mx-auto mt-20"
        onSubmit={handleChangePassword}
      >
        <TextField
          label={"Contraseña"}
          name={"password"}
          value={emailChange.password}
          onChange={handleOnChange}
          placeholder={"Ingrese tu contraseña"}
        />

        <TextField
          label={"Nuevo correo electronico"}
          name={"newEmail"}
          value={emailChange.newEmail}
          onChange={handleOnChange}
          placeholder={"Ingrese tu nuevo correo electronico"}
        />

        <TextField
          label={"Repetir nuevo correo electronico"}
          name={"confirmNewEmail"}
          value={emailChange.confirmNewEmail}
          onChange={handleOnChange}
          placeholder={"Repite tu nuevo correo electronico"}
        />

        <div className="mt-5">
          <BasicButton
            title={"Cambiar correo electronico"}
            type="submit"
            full
            fullWidth
          />
        </div>
      </form>
    </>
  );
};

export default ResetEmail;
