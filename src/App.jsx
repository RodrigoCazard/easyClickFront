import "./App.css";
import Footer from "./components/layouts/Footer/Footer";

import AppRoutes from "./routes/Routes.jsx";

import { HashRouter } from "react-router-dom";

function App() {
  return (
    <HashRouter>
      <AppRoutes />
      <Footer />
    </HashRouter>
  );
}

export default App;
