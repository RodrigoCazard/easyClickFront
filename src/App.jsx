import "./App.css";
import Footer from "./components/layouts/Footer/Footer";
import { UserProvider } from "./context/UserContext/UserContext.jsx";

import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

function App() {
  return (
    <UserProvider>
      <HashRouter>
        <AppRoutes />
        <Footer />
      </HashRouter>
    </UserProvider>
  );
}

export default App;
