import {
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ProfileSection from "./ProfileSection.jsx";

import { motion } from "framer-motion";

import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PowerSettingsNewOutlinedIcon from "@mui/icons-material/PowerSettingsNewOutlined";

import "aos/dist/aos.css";

// import TestDeleteAddress from "../../components/layouts/LoginRegister/TestShowAddress.jsx";

import { ListItemPrefix } from "@material-tailwind/react";
import { AddressSection } from "./Sections/AddressSection.jsx";
import { DashboardSection } from "./Sections/DashboardSection.jsx";
import { OrderSection } from "./Sections/OrderSection.jsx";
import { FavoriteSection } from "./Sections/FavoriteSection.jsx";
import { PersonalInfoSection } from "./Sections/PersonalInfoSection.jsx";

const ProfileList = ({ handleChangePage, pageState }) => {
  const pages = [
    {
      index: 1,
      title: "Panel principal",
      icon: <Person2OutlinedIcon></Person2OutlinedIcon>,
    },
    { index: 2, title: "Ordenes", icon: <ReceiptLongOutlinedIcon /> },
    {
      index: 3,
      title: "Direcciones",
      icon: <LocalShippingOutlinedIcon></LocalShippingOutlinedIcon>,
    },
    {
      index: 4,
      title: "Datos personales",
      icon: <ManageAccountsOutlinedIcon></ManageAccountsOutlinedIcon>,
    },
    {
      index: 5,
      title: "Favoritos",
      icon: <FavoriteBorderOutlinedIcon></FavoriteBorderOutlinedIcon>,
    },
  ];

  return (
    <List className="bg-black/[0.03]">
      {pages.map((page) => (
        <>
          <ListItem
            key={page.index}
            className={`my-1  ${
              pageState === page.index ? "text-brown" : "text-black"
            }`}
          >
            <ListItemButton
              onClick={() => {
                handleChangePage(page.index);
              }}
            >
              <ListItemPrefix>{page.icon}</ListItemPrefix>
              <ListItemText primary={page.title} />
            </ListItemButton>
          </ListItem>
          <Divider variant="middle" className="opacity-50"></Divider>
        </>
      ))}
      <ListItem key={6}>
        <ListItemButton>
          <ListItemPrefix>
            <PowerSettingsNewOutlinedIcon></PowerSettingsNewOutlinedIcon>{" "}
          </ListItemPrefix>
          <ListItemText primary="Cerrar sesion" />
        </ListItemButton>
      </ListItem>
    </List>
  );
};
export const Profile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900); // Cambia el valor 768 según lo que consideres "móvil"
    };

    handleResize(); // Para detectar el tipo de dispositivo al cargar la página

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const [page, setPage] = useState(1);

  const handleChangePage = (page) => {
    setPage(page);
  };

  const pages = {
    1: (
      <ProfileSection
        content={
          <DashboardSection
            handleChangePage={handleChangePage}
          ></DashboardSection>
        }
      />
    ),
    2: <ProfileSection content={<OrderSection></OrderSection>} />,
    3: <ProfileSection content={<AddressSection></AddressSection>} />,
    4: <ProfileSection content={<PersonalInfoSection></PersonalInfoSection>} />,
    5: <ProfileSection content={<FavoriteSection></FavoriteSection>} />,
  };

  return (
    <div>
      <div className="mb-24 flex justify-between items-center">
        <div>
          <h2 className="text-5xl">Bienvenido,</h2>
          <p className="text-greyLetter text-base mt-1">Gestiona tu perfil</p>
        </div>
        <button className="flex items-center">
          <PowerSettingsNewOutlinedIcon></PowerSettingsNewOutlinedIcon>
          <p className="ml-3">Cerrar sesión</p>
        </button>
      </div>

      <Grid container className="mxauto" columnSpacing={5}>
        <Grid item xs={12} md={3}>
          <button
            onClick={() => handleChangePage(2)}
            className="bg-white border-2 border-black px-10 py-20 text-start hover:-translate-y-2 transition shadow-lg "
          >
            <div className="h-[300px]">
              <h2 className="text-4xl mb-12">Órdenes</h2>
              <p>
                Revista tu historial de compras y gestiona tus devoluciones.
              </p>
            </div>
          </button>
        </Grid>
        <Grid item xs={12} md={3}>
          <button
            onClick={() => handleChangePage(3)}
            className="  border-2 border-black  text-start hover:-translate-y-2 transition shadow-lg"
          >
            <div className="h-[460px]">
              <h2 className="text-4xl mb-12 flex justify-center items-center bg-proRed h-[300px]">
                Direcciones
              </h2>
              <p className="flex justify-center items-center mx-5 text-center">
                Administra tus direcciones de envio y facturación.
              </p>
            </div>
          </button>
        </Grid>
        <Grid item xs={12} md={3}>
          <button
            onClick={() => handleChangePage(4)}
            className="bg-white  border-2 border-black px-10 py-20 text-start hover:-translate-y-2 transition shadow-lg"
          >
            <div className="h-[300px]">
              <h2 className="text-4xl mb-12">Datos Personales</h2>
              <p>Actualiza tu información personal y cambia tu contraseña.</p>
            </div>
          </button>
        </Grid>
        <Grid item xs={12} md={3}>
          <button
            onClick={() => handleChangePage(5)}
            className=" bg-white  border-2 border-black px-10 py-20 text-start hover:-translate-y-2 transition shadow-lg"
          >
            <div className="h-[300px]">
              <h2 className="text-4xl mb-12">Favoritos</h2>
              <p>
                Revisa tu lista de deseos y productos marcados como favoritos.
              </p>
            </div>
          </button>
        </Grid>
      </Grid>
      {/* <Grid container className="mx-auto" rowSpacing={10}>
        <Grid item xs={12} md={3}>
          <ProfileList handleChangePage={handleChangePage} pageState={page} />
        </Grid>
        <Grid item xs={12} md={8} className="rounded " sx={{ ml: "auto" }}>
          <motion.div
            key={page}
            initial={isMobile ? { y: 100, opacity: 0 } : { x: 100, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={isMobile ? { y: -100, opacity: 0 } : { x: 100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {pages[page]}
          </motion.div>
        </Grid>
      </Grid> */}
    </div>
  );
};
