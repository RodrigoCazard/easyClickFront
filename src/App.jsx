import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import { UserProvider } from "./context/UserContext/UserContext.jsx";

import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

import { UserContext } from "./context/UserContext/UserContext.jsx";
import { useContext } from "react";
import Login from "./components/layouts/LoginRegister/TestLogin.jsx";
import { SideBar } from "./components/layouts/SiderBar/SideBar.jsx";

function App() {
  const logout = useContext(UserContext);

  return (
    <UserProvider>
      {/* <button onClick={logout} className="p-4 border-black border-2">
        lOGOUT
      </button> */}

      {/* <Login/> */}

      <HashRouter>
        <AppRoutes />
        <Footer />
      </HashRouter>
    </UserProvider>
  );
}

export default App;
