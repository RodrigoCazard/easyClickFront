import React, { useContext } from "react";
import Navbar from "../../components/layouts/Header/Navbar/Navbar.jsx";
import { Profile } from "./Profile";
import Section from "../../components/layouts/Section/Section";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import Footer from "../../components/layouts/Footer/Footer.jsx";
import { motion } from "framer-motion";

import { UserContext } from "../../context/UserContext/UserContext.jsx";
const links = [{ label: "Perfil", url: "#" }];

const ProfilePage = () => {
  const { token } = useContext(UserContext);

  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar variant={"perfil"} />
      <BreadCrumb links={links}></BreadCrumb>
      {token ? (
        <>
          {" "}
          <Section content={<Profile />}> </Section>
        </>
      ) : (
        <div className="container mx-auto mt-28 mb-40">
          No hay usario en la sesion
        </div>
      )}
      <Footer />{" "}
    </motion.div>
  );
};

export default ProfilePage;
