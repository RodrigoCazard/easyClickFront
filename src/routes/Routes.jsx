import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";

import ProductPage from "../pages/ProductPage/ProductPage";

import { UserContext } from "../context/UserContext/UserContext.jsx";
import LoginRegisterPage from "../pages/LoginRegisterPage/LoginRegisterPage.jsx";

export default function AppRoutes() {
  // const { currentUser, checkSession, message, error } = useContext(UserContext);
  // const [isChecking, setIsCheking] = useState(false);

  // useEffect(() => {
  //   message && console.log(message) && setIsCheking(false);

  //   error && console.log(error) && setIsCheking(false);

  //   currentUser && console.log(currentUser) && setIsCheking(false);
  // }, [isChecking, message, error, currentUser]);

  // useEffect(() => {
  //   checkSession()
  //     .then((response) => {
  //       console.log(response);
  //     })
  //     .finally(() => {
  //       setIsCheking(true);
  //     });
  // }, [currentUser && currentUser._id]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Ejemplo para agregar más pages */}
      <Route path="/perfil" element={<ProfilePage />} />
      <Route path="/productos" element={<ProductPage />} />
      {}
      <Route path="/acceder" element={<LoginRegisterPage />}></Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
