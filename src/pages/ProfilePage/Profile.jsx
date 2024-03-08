import {
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import ProfileSection from "./ProfileSection.jsx";

import { motion, AnimatePresence } from "framer-motion";

import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PowerSettingsNewOutlinedIcon from "@mui/icons-material/PowerSettingsNewOutlined";

import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

import "aos/dist/aos.css";

// import TestDeleteAddress from "../../components/layouts/LoginRegister/TestShowAddress.jsx";

import { ListItemPrefix } from "@material-tailwind/react";
import { AddressSection } from "./Sections/AddressSection.jsx";
import { DashboardSection } from "./Sections/DashboardSection.jsx";
import { OrderSection } from "./Sections/OrderSection.jsx";
import { FavoriteSection } from "./Sections/FavoriteSection.jsx";
import { PersonalInfoSection } from "./Sections/PersonalInfoSection.jsx";
import { UserContext } from "../../context/UserContext/UserContext.jsx";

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
    <List className="border border-gray-400 ">
      {pages.map((page) => (
        <>
          <ListItem
            key={page.index}
            className={`my-1  ${pageState === page.index ? "text-brown" : "text-black"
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

  const { logout } = useContext(UserContext);

  const [activeSection, setActiveSection] = useState(null);

  const transition = { duration: 0.5 };

  const gridVariants = {
    hidden: { scaleY: 0, opacity: 0, transition },
    visible: { scaleY: 1, opacity: 1, transition },
    exit: { scaleY: 0, opacity: 0, transition: { ...transition, duration: 0.3 } }
  };

  const sectionVariants = {
    hidden: { y: 1000, opacity: 0, transition },
    visible: { y: 0, opacity: 1, transition },
    exit: { y: 1000, opacity: 0, transition }
  };

  const sectionButtonContent = {
    1: {
      title: "Órdenes",
      paragraph: "Revisa el estado de tus órdenes",
      backgroundImage: "url('https://cdn.pixabay.com/photo/2016/11/23/15/06/wooden-floor-1853409_1280.jpg')"
    },
    2: {
      title: "Direcciones",
      paragraph: "Administra tus direcciones de envío y facturación",
      backgroundImage: "url('https://cdn.pixabay.com/photo/2016/11/29/01/51/wood-1866654_1280.jpg')"
    },
    3: {
      title: "Datos personales",
      paragraph: "Edita tu contraseña y detalles de cuenta",
      backgroundImage: "url('https://cdn.pixabay.com/photo/2016/11/23/15/04/wood-1853403_1280.jpg')"
    },
    4: {
      title: "Favoritos",
      paragraph: "Administra tus productos favoritos",
      backgroundImage: "url('https://cdn.pixabay.com/photo/2016/11/29/01/54/wood-1866667_1280.jpg')"
    }
  }

  return (
    <div>
      <div className="mb-24 flex justify-between items-center">
        <div>
          <h2 className="text-5xl">Bienvenido,</h2>
          <p className="text-greyLetter text-base mt-1">Gestiona tu perfil</p>
        </div>
        <button className="flex items-center" onClick={logout}>
          <PowerSettingsNewOutlinedIcon />
          <p className="ml-3">Cerrar sesión</p>
        </button>
      </div>

      <AnimatePresence>
        {!activeSection ? (
          <Grid container columnSpacing={5}>
            {[1, 2, 3, 4].map((sectionIndex) => (
              <Grid item xs={6} md={3} key={sectionIndex}>
                <motion.div
                  variants={gridVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <button
                    onClick={() => setActiveSection(sectionIndex)}
                    className={`border-2 border-black text-start hover:-translate-y-2 transition shadow-lg ${activeSection === sectionIndex ? 'bg-red-500' : 'bg-white'
                      }`}
                  >
                    <div className="h-[460px]">
                      <h2
                        className="text-4xl mb-6 flex justify-center items-center text-center h-[350px] mx-auto"
                        style={{
                          backgroundImage: sectionButtonContent[sectionIndex].backgroundImage,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      >
                        {sectionIndex === 3
                          ? <>
                            {"Datos"}
                            <br />
                            {"Personales"}
                          </>
                          : sectionButtonContent[sectionIndex].title}
                      </h2>
                      <p className="flex justify-center items-center mx-5 text-center">
                        {`${sectionButtonContent[sectionIndex].paragraph}`}
                      </p>
                    </div>
                  </button>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        ) : (
          <motion.div
            key="section"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Button onClick={() => setActiveSection(null)}>
              <ArrowBackOutlinedIcon />
              Back
            </Button>
            {activeSection === 1 && <OrderSection />}
            {activeSection === 2 && <AddressSection />}
            {activeSection === 3 && <PersonalInfoSection />}
            {activeSection === 4 && <FavoriteSection />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;

