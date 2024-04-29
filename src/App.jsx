import "./App.css";
import Footer from "./components/layouts/Footer/Footer";

import { ToastContainer } from "react-toastify";
import { AnimatePresence } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";
import AOS from "aos";
import { useEffect } from "react";
import ScrollToTop from "./utilities/ScrollToTop/ScrollToTop.jsx";

import { UserProvider } from "./context/UserContext/UserContext.jsx";

import { CartProvider } from "./context/CartContext/Cartcontext.jsx";
import { CartDrawerProvider } from "./context/CartDrawerContext/CartDrawerContext.jsx";
import { NewCartDrawer } from "./components/layouts/Header/StackCart/NewCartDrawer.jsx";
import { SessionProvider } from "./context/SessionContext/SessionContext.jsx";
import { ProductProvider } from "./context/ProductContext/ProductContext.jsx";

function App() {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000, offset: 200 });
  }, []);

  return (
    <CartProvider>
      <SessionProvider>
        <ProductProvider>
          <UserProvider>
            <CartDrawerProvider>
              <HashRouter>
                <ScrollToTop />
                <AnimatePresence mode="wait">
                  <AppRoutes />

                  <ToastContainer
                    className={"w-fit text-base md:text-base z-[99999]"}
                    position="bottom-left"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                    transition:Slide
                  />
                  <NewCartDrawer></NewCartDrawer>
                </AnimatePresence>
              </HashRouter>
            </CartDrawerProvider>
          </UserProvider>
        </ProductProvider>
      </SessionProvider>
    </CartProvider>
  );
}

export default App;
