import React, { useState, useEffect } from "react";
import logo from "../../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import DividerStack from "../Stack/Stack.jsx";
import StackCart from "../StackCart/StackCart.jsx";

import { Link } from "react-router-dom";

const Navbar = ({ variant }) => {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fondoNegro, setFondoNegro] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrolled = currentScrollPos > 10;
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
    <div className={`${variant && "h-24"} `}>
      <div
        className={` flex items-center w-screen justify-between z-50 transition-all  ${
          variant ? "border-b-0" : "border-b-2"
        } px-4 md:px-12 ${
          fondoNegro ? "py-1 " : "py-4 "
        }   duration-300 ease-in  ${variant ? "shadow-md" : ""} ${
          !visible ? "-translate-y-full" : "translate-y-0"
        } `}
        style={{
          position: "fixed",

          backgroundColor: fondoNegro ? "white" : "transparent",
        }}
      >
        <div>
          <Link to="/">
            <img src={logo} alt="Logo" className="w-32 sm:w-52 " />
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <DividerStack variant={variant} />
        </div>

        <div className="flex items-center justify-end ">
          <StackCart variant={variant} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
