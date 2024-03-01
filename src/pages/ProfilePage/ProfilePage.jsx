import React from "react";
import Navbar from "../../components/layouts/Header/Navbar/Navbar.jsx";
import Profile from "./Profile";
import Section from "../../components/layouts/Section/Section";
import BreadCrumb from "../../components/shared/BreadCrumb/BreadCrumb";

const links = [{ label: "Perfil", url: "#" }];
const ProfilePage = () => {
  return (
    <div>
      <Navbar variant={"perfil"} />

      <BreadCrumb links={links}></BreadCrumb>
      <Profile />
    </div>
  );
};

export default ProfilePage;
