import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";

import ProductPage from "../pages/ProductPage/ProductPage";

import { UserContext } from "../context/UserContext/UserContext.jsx";
import { ProductContext } from "../context/ProductContext/ProductContext.jsx";
import LoginRegisterPage from "../pages/LoginRegisterPage/LoginRegisterPage.jsx";
import ComingSoonPage from "../pages/ComingSoonPage/ComingSoonPage.jsx";
// import { Test } from "../components/Test/Test.jsx";
import { useLocation } from "react-router-dom";
import ScrollToTop from "../utilities/ScrollToTop/ScrollToTop.jsx";
import { ProductListPage } from "../pages/ProductListPage/ProductListPage.jsx";
import { CartContext } from "../context/CartContext/Cartcontext.jsx";
import { SessionContext } from "../context/SessionContext/SessionContext.jsx";
import { CheckoutPage } from "../pages/CheckoutPage/CheckoutPage.jsx";
import { ResetPasswordPage } from "../pages/ResetPasswordEmail/ResetPasswordPage.jsx";
import { ResetEmailPage } from "../pages/ResetPasswordEmail/ResetEmailPage.jsx";

export default function AppRoutes() {
  const location = useLocation();

  const { consultNewProducts, newProductsIds } = useContext(ProductContext);

  const { currentUser, checkSession, getFavoritesIds } =
    useContext(UserContext);
  const [isChecking, setIsCheking] = useState(false);

  const { getCart, currentCart } = useContext(CartContext);

  const { createSession, session } = useContext(SessionContext);
  useEffect(() => {
    checkSession().finally(() => {
      setIsCheking(true);
    });
    getFavoritesIds().then((res) => console.log(res));
  }, [currentUser && currentUser._id]);

  useEffect(() => {
    createSession().then((res) => console.log(currentCart));
    if (newProductsIds.length === 0) {
      consultNewProducts().then((res) => console.log(res));
    }
  }, []);

  useEffect(() => {
    getCart(session?.cart_id).then((res) => console.log(currentCart));
  }, [session]);

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />

      {/* Ejemplo para agregar mÃ¡s pages */}
      <Route path="/perfil" element={<ProfilePage />} />
      <Route path="/producto/:id" element={<ProductPage />} />
      <Route path="/productos" element={<ProductListPage />} />
      <Route path="/productos/:category" element={<ProductListPage />} />
      <Route path="/cambiar/contraseña/:key" element={<ResetPasswordPage />} />
      <Route path="/cambiar/email/:key" element={<ResetEmailPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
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
