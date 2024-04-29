import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";
import ProductPage from "../pages/ProductPage/ProductPage";
import { UserContext } from "../context/UserContext/UserContext.jsx";
import { ProductContext } from "../context/ProductContext/ProductContext.jsx";
import LoginRegisterPage from "../pages/LoginRegisterPage/LoginRegisterPage.jsx";
import ComingSoonPage from "../pages/ComingSoonPage/ComingSoonPage.jsx";
import { useLocation } from "react-router-dom";
import ScrollToTop from "../utilities/ScrollToTop/ScrollToTop.jsx";
import { ProductListPage } from "../pages/ProductListPage/ProductListPage.jsx";
import { CartContext } from "../context/CartContext/Cartcontext.jsx";
import { SessionContext } from "../context/SessionContext/SessionContext.jsx";
import { CheckoutPage } from "../pages/CheckoutPage/CheckoutPage.jsx";
import { ResetPasswordPage } from "../pages/ResetPasswordEmail/ResetPasswordPage.jsx";
import { ResetEmailPage } from "../pages/ResetPasswordEmail/ResetEmailPage.jsx";
import { ForgotPasswordPage } from "../pages/ResetPasswordEmail/ForgotPasswordPage.jsx";

// Componente de protección de ruta

export default function AppRoutes() {
  const location = useLocation();
<<<<<<< HEAD
=======

  const { consultNewProducts, newProductsIds } = useContext(ProductContext);

>>>>>>> 64b34ae6e42a03cae2efb9c4a38e0e79871daeef
  const { currentUser, checkSession, getFavoritesIds } =
    useContext(UserContext);
  const [isChecking, setIsChecking] = useState(false);
  const { getCart, currentCart } = useContext(CartContext);
  const { createSession, session } = useContext(SessionContext);

  useEffect(() => {
    checkSession().finally(() => {
      setIsChecking(true);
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

  const PrivateRoute = ({ children }) => {
    const { currentUser } = useContext(UserContext);

    return currentUser ? children : <Navigate to="/" />;
  };

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/perfil"
        element={
          <PrivateRoute>
            <ProfilePage />
          </PrivateRoute>
        }
      />
      <Route path="/producto/:id" element={<ProductPage />} />
      <Route path="/productos" element={<ProductListPage />} />
      <Route path="/productos/:category" element={<ProductListPage />} />
      <Route
        path="/cambiar/contraseña/:key"
        element={
          <PrivateRoute>
            <ResetPasswordPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/cambiar/email/:key"
        element={
          <PrivateRoute>
            <ResetEmailPage />
          </PrivateRoute>
        }
      />
      <Route path="/olvidar/contraseña" element={<ForgotPasswordPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route
        path="/productos/:category/:subCategory"
        element={<ProductListPage />}
      />
      <Route path="/proximamente" element={<ComingSoonPage />} />
      <Route path="/ingresar" element={<LoginRegisterPage />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
