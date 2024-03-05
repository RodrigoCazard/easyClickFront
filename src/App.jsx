import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import { UserProvider } from "./context/UserContext/UserContext.jsx";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

function App() {
  return (
    <UserProvider>
      <HashRouter>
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
      </HashRouter>
    </UserProvider>
  );
}

export default App;
