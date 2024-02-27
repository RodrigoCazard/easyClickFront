import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import { UserProvider } from "./context/UserContext/UserContext.jsx";

import Test from "./components/layouts/LoginRegister/Test.jsx";

import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

function App() {
  return (
    <UserProvider>
      <Test />
      <HashRouter>
        <AppRoutes />
        <Footer />
      </HashRouter>
    </UserProvider>
  );
}

export default App;
