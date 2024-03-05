import React, { useContext } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
import { Grid } from "@mui/material";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PowerSettingsNewOutlinedIcon from "@mui/icons-material/PowerSettingsNewOutlined";

export const DashboardSection = () => {
  const { currentUser } = useContext(UserContext);
  console.log(currentUser);
  return (
    <div className="w-full h-full">
      <p className="mb-5">
        {" "}
        Hola {currentUser?.first_name} {currentUser?.last_name} (¿no eres{" "}
        {currentUser?.first_name} {currentUser?.last_name}? Cerrar sesión)
      </p>
      <p className="mb-11">
        Desde tu panel de principal, puedes ver tus{" "}
        <a className="underline">ordenes recientes</a>, gestionar tus{" "}
        <a className="underline">direcciones de envío</a> y{" "}
        <a className="underline">facturación</a>, y{" "}
        <a className="underline">editar tu contraseña y detalles de cuenta</a>.
      </p>
      <Grid container columnSpacing={5} rowSpacing={5}>
        <Grid item xs={6} sm={4}>
          <div className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white group">
            <div>
              <ReceiptLongOutlinedIcon></ReceiptLongOutlinedIcon>
              <p> Ordenes</p>
            </div>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white ">
            <LocalShippingOutlinedIcon></LocalShippingOutlinedIcon>
            <p> Direcciones</p>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white">
            <ManageAccountsOutlinedIcon></ManageAccountsOutlinedIcon>
            <p> Datos Personales</p>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white">
            <FavoriteBorderOutlinedIcon></FavoriteBorderOutlinedIcon>
            <p>Favoritos</p>
          </div>
        </Grid>
        <Grid item xs={12} sm={4}>
          <div className="outline h-full py-14 flex-col text-center  cursor-pointer hover:bg-black transition hover:text-white">
            <PowerSettingsNewOutlinedIcon></PowerSettingsNewOutlinedIcon>
            <p> Cerrar sesión</p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};
