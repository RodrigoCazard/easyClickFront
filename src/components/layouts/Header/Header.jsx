import React, { useState, useEffect } from "react";
import logo from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import DividerStack from "./Stack/Stack.jsx";
import StackCart from "./StackCart/StackCart.jsx";
import { Grid } from "@mui/material";
import Carousel from "./Carousel/Carousel.jsx";

import Navbar from "./Navbar/Navbar.jsx";

const categories = ["Hogar", "Mascotas", "Exhibidores", "Ventas por mayor"];

const Header = () => {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fondoNegro, setFondoNegro] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrolled = currentScrollPos > 100;
      const visible = prevScrollPos > currentScrollPos || !isScrolled;

      setPrevScrollPos(currentScrollPos);
      setVisible(visible);
      setFondoNegro(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollPos]);

  return (
    <>
      <Navbar />

      <Carousel
        className="w-full"
        style={{
          height: "auto",
          zIndex: -1,
        }}
      />
    </>
  );
};

export default Header;
