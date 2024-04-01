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

import { SessionProvider } from "./context/SessionContext/SessionContext.jsx";

import { CartProvider } from "./context/CartContext/Cartcontext.jsx";

function App() {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000, offset: 200 });
  }, []);

  return (
    <UserProvider>

      <SessionProvider>

        <CartProvider>
          <HashRouter>
            <ScrollToTop />
            <AnimatePresence mode="wait">
              <AppRoutes />

              <ToastContainer
                className={"w-fit text-base md:text-base"}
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
            </AnimatePresence>
          </HashRouter>
        </CartProvider>

      </SessionProvider>
    </UserProvider>
  );
}

export default App;
