import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";

import ProductPage from "../pages/ProductPage/ProductPage";

import { UserContext } from "../context/UserContext/UserContext.jsx";
import LoginRegisterPage from "../pages/LoginRegisterPage/LoginRegisterPage.jsx";
import ComingSoonPage from "../pages/ComingSoonPage/ComingSoonPage.jsx";
// import { Test } from "../components/Test/Test.jsx";
import { useLocation } from "react-router-dom";
import ScrollToTop from "../utilities/ScrollToTop/ScrollToTop.jsx";
import { ProductListPage } from "../pages/ProductListPage/ProductListPage.jsx";
import { CartContext } from "../context/CartContext/Cartcontext.jsx";
import { SessionContext } from "../context/SessionContext/SessionContext.jsx";
export default function AppRoutes() {
  const location = useLocation();

  const { currentUser, checkSession, message, error, token } =
    useContext(UserContext);
  const [isChecking, setIsCheking] = useState(false);

  const { getCart, currentCart } = useContext(CartContext);

  const { createSession, getSession, deleteSession } = useContext(SessionContext);

  useEffect(() => {
    checkSession().finally(() => {
      setIsCheking(true);
    });
  }, [currentUser && currentUser._id]);

  useEffect(() => {
    createSession().then((res) => console.log(res));
    // createSession().then((res) => {
    //   res &&
    //     getSession().then((res) => {
    //       res &&
    //         getCart().then((res) => {
    //           console.log(res);
    //         });
    //     });
    // });
  }, []);

  useEffect(() => {

    if (!currentUser && session?.user_id !== null) {

      deleteSession().then((res) => console.log(res))

    }

    if (!session?._id) {
      createSession().then((res) => console.log(res))
    }

    if (currentUser?._id && session?.user_id !== null) {

      getSession().then((res) => console.log(res))

    }

  }, [session, currentUser && currentUser._id])

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />

      {/* Ejemplo para agregar más pages */}
      <Route path="/perfil" element={<ProfilePage />} />
      <Route path="/producto/:id" element={<ProductPage />} />
      <Route path="/productos" element={<ProductListPage />} />
      <Route path="/productos/:category" element={<ProductListPage />} />

      <Route
        path="/productos/:category/:subCategory"
        element={<ProductListPage />}
      />
      <Route path="/proximamente" element={<ComingSoonPage />} />
      {/* <Route path="/test" element={<Test />} /> */}
      <Route path="/ingresar" element={<LoginRegisterPage />}></Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
