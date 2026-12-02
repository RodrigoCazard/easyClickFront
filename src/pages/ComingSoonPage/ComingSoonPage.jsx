import React from "react";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import Logo from "../../../public/assets/imgs/logoEjemplo_coloreado.png";
import Grid from "@mui/material/Grid";
import BackButton from "../../components/core/Button/BackButton";
import { motion } from "framer-motion";
import ComingSoonImg from "../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";

const ComingSoonPage = () => {
      return (
            <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
            >
                  <Grid container className="h-screen">
                        <BackButton></BackButton>
                        <Grid
                              item
                              xs={12}
                              sm={6}
                              className="w-full mx-auto  h-full flex items-center justify-center "
                        >
                              <div className=" lg:w-[55%] w-full lg:mx-auto mx-4">
                                    <img
                                          src={Logo}
                                          className="w-[70%] mx-auto xl:w-[55%] md:mx-0 h-full mb-20"
                                          alt="Coming Soon"
                                    ></img>
                                    <div className="w-full xl:w-[70%]  text-center sm:text-start ">
                                          <h1 className="text-4xl md:text-5xl ">Próximamente...</h1>

                                          <p className="text-black/[0.7] mt-2 text-base mb-20">
                                                Suscríbete para recibir notificaciones y ser el primero en
                                                enterarte cuando esté lista!
                                          </p>
                                    </div>
                                    <div className="relative w-full border-b-black border-b ">
                                          <input
                                                className=" text-sm placeholder-black/[0.7]  outline-0 w-[70%]  py-3"
                                                placeholder="Ingresa tu correo "
                                                type="text"
                                          />
                                          <span className="absolute top-1/2  -translate-y-1/2 hover:text-black/[0.7]  cursor-pointer right-4">
                                                Subscribite
                                                <ArrowForwardOutlinedIcon
                                                      fontSize="small"
                                                      className="ml-1"
                                                ></ArrowForwardOutlinedIcon>
                                          </span>
                                    </div>
                                    <div className="mt-20"></div>
                              </div>
                        </Grid>
                        <Grid item xs={12} sm={6} className="w-full h-full sm:block hidden">
                              <img
                                    src={ComingSoonImg}
                                    className="w-full h-full object-cover"
                              ></img>
                        </Grid>
                  </Grid>
            </motion.div>
      );
};

export default ComingSoonPage;
