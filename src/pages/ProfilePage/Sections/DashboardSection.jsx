import React, { useContext } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
import { Grid } from "@mui/material";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PowerSettingsNewOutlinedIcon from "@mui/icons-material/PowerSettingsNewOutlined";

import { useNavigate } from "react-router-dom";

export const DashboardSection = ({ handleChangePage }) => {
  const navigate = useNavigate();

  const { currentUser, logout } = useContext(UserContext);
  console.log(currentUser);
  return (
    <div className="w-full h-full">
      <p className="mb-5">
        {" "}
        Hola {currentUser?.first_name} {currentUser?.last_name} (¿no eres{" "}
        {currentUser?.first_name} {currentUser?.last_name}? Cerrar sesión)
      </p>
      <p className="mb-11 text-greyLetter ">
        Desde tu panel de principal, puedes ver tus{" "}
        <a className="underline text-black">ordenes recientes</a>, gestionar tus{" "}
        <a className="underline text-black">direcciones de envío</a> y{" "}
        <a className="underline text-black">facturación</a>, y{" "}
        <a className="underline text-black">
          editar tu contraseña y detalles de cuenta
        </a>
        .
      </p>
      <Grid container columnSpacing={5} rowSpacing={5}>
        <Grid item xs={6} sm={4}>
          <div
            onClick={() => handleChangePage(2)}
            className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white group"
          >
            <div>
              <ReceiptLongOutlinedIcon fontSize="large"></ReceiptLongOutlinedIcon>
              <p> Ordenes</p>
            </div>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div
            onClick={() => handleChangePage(3)}
            className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white "
          >
            <LocalShippingOutlinedIcon fontSize="large"></LocalShippingOutlinedIcon>
            <p> Direcciones</p>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div
            onClick={() => handleChangePage(4)}
            className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white"
          >
            <ManageAccountsOutlinedIcon fontSize="large"></ManageAccountsOutlinedIcon>
            <p> Datos Personales</p>
          </div>
        </Grid>
        <Grid item xs={6} sm={4}>
          <div
            onClick={() => handleChangePage(5)}
            className="outline h-full py-14 flex-col text-center cursor-pointer hover:bg-black transition hover:text-white"
          >
            <FavoriteBorderOutlinedIcon fontSize="large"></FavoriteBorderOutlinedIcon>
            <p>Favoritos</p>
          </div>
        </Grid>
        <Grid item xs={12} sm={4}>
          <div
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="outline h-full py-14 flex-col text-center  cursor-pointer hover:bg-black transition hover:text-white"
          >
            <PowerSettingsNewOutlinedIcon fontSize="large"></PowerSettingsNewOutlinedIcon>
            <p> Cerrar sesión</p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};
