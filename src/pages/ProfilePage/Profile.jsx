import {
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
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
import Footer from "../../components/layouts/Footer/Footer.jsx";
import { ListItemPrefix } from "@material-tailwind/react";
import { AddressSection } from "./Sections/AddressSection.jsx";
import { DashboardSection } from "./Sections/DashboardSection.jsx";
import { OrderSection } from "./Sections/OrderSection.jsx";
import { FavoriteSection } from "./Sections/FavoriteSection.jsx";
import { PersonalInfoSection } from "./Sections/PersonalInfoSection.jsx";
import { UserContext } from "../../context/UserContext/UserContext.jsx";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const ProfileList = ({ handleChangePage, pageState }) => {
  const { logout } = useContext(UserContext);
  const navigate = useNavigate();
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
    <List className="border border-gray-400 ">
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
      <ListItem
        key={6}
        onClick={() => {
          logout();
          navigate("/");
        }}
      >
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

  const location = useLocation();

  const newPage = location.state || 1;

  const [page, setPage] = useState(newPage);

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
    <Grid container className="mx-auto" rowSpacing={10}>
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
    </Grid>
  );
};
