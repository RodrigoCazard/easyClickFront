import React, { useState, useEffect } from "react";
import logo from "../../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import DividerStack from "../Stack/Stack.jsx";
import StackCart from "../StackCart/StackCart.jsx";
import { Grid } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = ({ profile }) => {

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
                  <Grid
                        container
                        spacing={3}
                        className={`my-1 border-b-white/[0.6] z-10 border-b-2 px-12 py-4 transition duration-300 ease-in  ${fondoNegro ? "shadow-md" : ""
                              } ${!visible ? "-translate-y-full" : "translate-y-0"} `}
                        style={{
                              position: profile ? "relative" : "fixed",

                              backgroundColor: fondoNegro ? "white" : "transparent",
                        }}
                  >

                        <Grid item xs={2}>
                              <Link to="/">
                                    <img
                                          src={logo}
                                          alt="Logo"
                                          style={{
                                                width: "auto",
                                                height: "40px",
                                          }}
                                    />
                              </Link>
                        </Grid>


                        <Grid item xs={8} className="flex items-center justify-center">
                              <DividerStack />
                        </Grid>

                        <Grid item xs={2} className="flex items-center justify-end pr-4">
                              <StackCart />
                        </Grid>
                  </Grid>
            </>
      );
};

export default Navbar;
