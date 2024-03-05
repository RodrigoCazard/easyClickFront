import React from "react";
import Navbar from "../../components/layouts/Header/Navbar/Navbar.jsx";
import { Profile } from "./Profile";
import Section from "../../components/layouts/Section/Section";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";
import Footer from "../../components/layouts/Footer/Footer.jsx";

const links = [{ label: "Perfil", url: "#" }];
const ProfilePage = () => {
  return (
    <div className="overflow-hidden">
      <Navbar variant={"perfil"} />

      <BreadCrumb links={links}></BreadCrumb>
      <Section content={<Profile />}> </Section>
      <Footer />
    </div>
  );
};

export default ProfilePage;
