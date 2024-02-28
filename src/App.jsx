import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import { UserProvider } from "./context/UserContext/UserContext.jsx";

import AddShippingAddress from "./components/layouts/LoginRegister/TestShippingAddress.jsx";

import AddBillingAddress from "./components/layouts/LoginRegister/TestBillingAddress.jsx";

import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

import { UserContext } from "./context/UserContext/UserContext.jsx";
import { useContext } from "react";
import Login from "./components/layouts/LoginRegister/TestLogin.jsx";

function App() {
  const logout = useContext(UserContext);

  return (
    <UserProvider>
      {/* <button onClick={logout} className="p-4 border-black border-2">
        lOGOUT
      </button> */}

      {/* <Login></Login>
      <AddShippingAddress /> */}


      <HashRouter>
        <AppRoutes />
        <AddShippingAddress />
        <AddBillingAddress />
        <Footer />
      </HashRouter>
    </UserProvider>
  );
}

export default App;
