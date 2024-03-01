import React, { useState, useEffect } from "react";
import logo from "../../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import DividerStack from "../Stack/Stack.jsx";
import StackCart from "../StackCart/StackCart.jsx";
import { Grid } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = ({ variant }) => {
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
      console.log(visible);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollPos]);

  return (
    <>
      <div
        className={` flex w-screen justify-between z-50  border-b-2 px-4 md:px-12  py-4 ${!variant ? "transition" : "transition-none"
          } duration-300 ease-in  ${fondoNegro ? "shadow-md" : ""} ${!visible ? "-translate-y-full" : "translate-y-0"
          } `}
        style={{
          position: variant ? "relative" : "fixed",

          backgroundColor: fondoNegro ? "white" : "transparent",
        }}
      >
        <div>
          <Link to="/">
            <img src={logo} alt="Logo" className="w-52" />
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <DividerStack variant={variant} />
        </div>

        <div className="flex items-center justify-end ">
          <StackCart variant={variant} />
        </div>
      </div>
    </>
  );
};

export default Navbar;
