import React from "react";
import Navbar from "../../components/layouts/Header/Navbar/Navbar.jsx";
import { Profile } from "./Profile";
import Section from "../../components/layouts/Section/Section";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import Footer from "../../components/layouts/Footer/Footer.jsx";
import { motion } from "framer-motion";
const links = [{ label: "Perfil", url: "#" }];
const ProfilePage = () => {
  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar variant={"perfil"} />

      <BreadCrumb links={links}></BreadCrumb>
      <Section content={<Profile />}> </Section>
      <Footer />
    </motion.div>
  );
};

export default ProfilePage;
