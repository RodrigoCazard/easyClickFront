import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
import { TextField } from "../../../components/core/Input/TextField";
import { Backdrop, CircularProgress, Grid } from "@mui/material";
import { validateUserUpdate } from "../../../utilities/Validation/inputValidation";
import BasicButton from "../../../components/core/Button/BasicButton";
import { toast } from "react-toastify";

export const PersonalInfoSection = () => {
  const { currentUser, update, sendChangePassword, sendChangeEmail } =
    useContext(UserContext);

  const [isLoading, setIsLoading] = useState(false);

  const [user, setUser] = useState({
    first_name: currentUser.first_name,
    last_name: currentUser.last_name,
    display_name: currentUser.display_name,
  });

  const handleChangePassword = () => {
    setIsLoading(true);
    sendChangePassword().finally(() => setIsLoading(false));
  };

  const handleChangeEmail = () => {
    setIsLoading(true);
    sendChangeEmail().finally(() => setIsLoading(false));
  };

  const updateUser = () => {
    setIsLoading(true);
    const errorMessage = validateUserUpdate(user);
    if (errorMessage) {
      toast.error(errorMessage);
      setIsLoading(false);
    } else {
      update(user)
        .then((res) => {
          console.log(res);
          if (!res.errors) {
            toast.success(res.message);
          } else {
            if (Array.isArray(res.errors)) {
              res.errors.map((error) => {
                toast.error(error);
              });
            } else toast.error(res.errors);
          }
        })
        .finally(() => setIsLoading(false));
    }
  };
  const handleOnChange = (e) => {
    if (e.target.name === "email") {
      setUser({
        ...user,
        [e.target.name]: e.target.value.toLowerCase(),
      });
    } else if (
      e.target.name === "first_name" ||
      e.target.name === "last_name"
    ) {
      setUser({
        ...user,
        [e.target.name]:
          e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1),
      });
    } else {
      setUser({
        ...user,
        [e.target.name]: e.target.value,
      });
    }
  };

  return (
    <Grid container columnSpacing={5}>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <Grid item xs={12} md={6}>
        <TextField
          label={"Nombre"}
          name={"first_name"}
          placeholder={"Tu nombre"}
          value={user.first_name}
          onChange={handleOnChange}
        ></TextField>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          label={"Apellido"}
          name={"last_name"}
          placeholder={"Tu apellido"}
          value={user.last_name}
          onChange={handleOnChange}
        ></TextField>
      </Grid>

      <Grid item xs={12}>
        <div>
          {" "}
          <TextField
            label={"Nombre a mostrar"}
            name={"display_name"}
            placeholder={"Tu nombre a mostrar"}
            value={user.display_name}
            onChange={handleOnChange}
            small={
              "Asi será cómo se mostrará tu nombre en la sección de cuenta y en las reseñas."
            }
          ></TextField>{" "}
        </div>
      </Grid>
      <Grid item xs={12}>
        <div onClick={updateUser}>
          <BasicButton title={"Editar"} full></BasicButton>
        </div>
        <hr className="my-5"></hr>
        <h2 className="mt-4">
          Por seguridad los siguientes cambios se realizaran mediante el envio
          de un correo electronico
        </h2>
        <div className="flex flex-wrap gap-10 mt-10 justify-center lg:justify-start">
          <div onClick={handleChangePassword}>
            <BasicButton
              full
              title={"Cambiar contraseña"}
              className="mt-5"
            ></BasicButton>
          </div>
          <div onClick={handleChangeEmail}>
            <BasicButton
              full
              title={"Cambiar correo electronico"}
              className="mt-5"
            ></BasicButton>
          </div>
        </div>
      </Grid>
    </Grid>
  );
};
