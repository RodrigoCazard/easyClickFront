import { Grid } from "@mui/material";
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

import { AddressSection } from "./Sections/AddressSection.jsx";
import { DashboardSection } from "./Sections/DashboardSection.jsx";
import { OrderSection } from "./Sections/OrderSection.jsx";
import { FavoriteSection } from "./Sections/FavoriteSection.jsx";
import { PersonalInfoSection } from "./Sections/PersonalInfoSection.jsx";
import { UserContext } from "../../context/UserContext/UserContext.jsx";

// const ProfileList = ({ handleChangePage, pageState }) => {
//   const pages = [
//     {
//       index: 1,
//       title: "Panel principal",
//       icon: <Person2OutlinedIcon></Person2OutlinedIcon>,
//     },
//     { index: 2, title: "Ordenes", icon: <ReceiptLongOutlinedIcon /> },
//     {
//       index: 3,
//       title: "Direcciones",
//       icon: <LocalShippingOutlinedIcon></LocalShippingOutlinedIcon>,
//     },
//     {
//       index: 4,
//       title: "Datos personales",
//       icon: <ManageAccountsOutlinedIcon></ManageAccountsOutlinedIcon>,
//     },
//     {
//       index: 5,
//       title: "Favoritos",
//       icon: <FavoriteBorderOutlinedIcon></FavoriteBorderOutlinedIcon>,
//     },
//   ];

//   return (
//     <List className="border border-gray-400 ">
//       {pages.map((page) => (
//         <>
//           <ListItem
//             key={page.index}
//             className={`my-1  ${
//               pageState === page.index ? "text-brown" : "text-black"
//             }`}
//           >
//             <ListItemButton
//               onClick={() => {
//                 handleChangePage(page.index);
//               }}
//             >
//               <ListItemPrefix>{page.icon}</ListItemPrefix>
//               <ListItemText primary={page.title} />
//             </ListItemButton>
//           </ListItem>
//           <Divider variant="middle" className="opacity-50"></Divider>
//         </>
//       ))}
//       <ListItem key={6}>
//         <ListItemButton>
//           <ListItemPrefix>
//             <PowerSettingsNewOutlinedIcon></PowerSettingsNewOutlinedIcon>{" "}
//           </ListItemPrefix>
//           <ListItemText primary="Cerrar sesion" />
//         </ListItemButton>
//       </ListItem>
//     </List>
//   );
// };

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
    hidden: { opacity: 0, transition },
    visible: { opacity: 1, transition },
  };

  const sectionVariants = {
    hidden: { opacity: 0, transition },
    visible: { opacity: 1, transition },
  };

  const sectionButtonContent = {
    1: {
      title: "Órdenes",
      paragraph: "Revista tu historial de compras y gestiona tus devoluciones",
    },
    2: {
      title: "Direcciones",
      paragraph: "Administra tus direcciones de envío y facturación",
    },
    3: {
      title: "Datos personales",
      paragraph:
        "Actualiza tu información personal, cambia tu contraseña y tu correo electronico",
    },
    4: {
      title: "Favoritos",
      paragraph:
        "Revista tu lista de deseos y productos marcados como favoritos.",
    },
  };

  return (
    <div>
      <div className="mb-24 flex flex-wrap gap-8 justify-center md:justify-between  items-center">
        <div>
          <h2 className="text-5xl">Bienvenido,</h2>
          <p className="text-greyLetter text-base mt-1">Gestiona tu perfil</p>
        </div>
        <button
          className="flex items-center  border-black p-2 "
          onClick={logout}
        >
          <PowerSettingsNewOutlinedIcon />
          <p className="ml-3">Cerrar sesión</p>
        </button>
      </div>

      <AnimatePresence>
        {!activeSection ? (
          <Grid container spacing={5}>
            {[1, 2, 3, 4].map((sectionIndex, index) => (
              <Grid item xs={12} lg={3} md={6} key={index}>
                <motion.div
                  variants={gridVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <button
                    onClick={() => setActiveSection(sectionIndex)}
                    className={`border-2 border-black w-full text-start hover:-translate-y-2 transition shadow-lg ${
                      activeSection === sectionIndex ? "bg-red-500" : "bg-white"
                    }`}
                  >
                    <div className="h-[300px] lg:h-[450px] md:h-[320px] lg:py-16 lg:px-8  py-8 px-4">
                      <h2
                        className="text-4xl mb-3 lg:mb-12 mx-auto text-brown"
                        style={{
                          backgroundImage:
                            sectionButtonContent[sectionIndex].backgroundImage,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      >
                        {sectionIndex === 3 ? (
                          <>
                            {"Datos"}
                            <br />
                            {"Personales"}
                          </>
                        ) : (
                          sectionButtonContent[sectionIndex].title
                        )}
                      </h2>
                      <p className=" ">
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
            <button className="mb-10" onClick={() => setActiveSection(null)}>
              <ArrowBackOutlinedIcon />
              Atras
            </button>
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
