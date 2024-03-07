import { Grid } from "@mui/material";
import React, { useState } from "react";
import logo from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

import { suscribeNoRegisted } from "../../../utilities/Newsletter/Newsletter";
import { toast } from "react-toastify";
import { isEmailValid } from "../../../utilities/Validation/inputValidation";

const Footer = () => {
  const [emailToSuscribe, setEmailToSuscribe] = useState({
    email: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = () => {
    if (!isEmailValid(emailToSuscribe.email)) {
      toast.error("El correo electrónico no es válido");
    } else {
      suscribeNoRegisted(emailToSuscribe).then((res) => {
        setEmailToSuscribe({ email: "" });
      });
    }
  };

  return (
    <div className="bg-[#232323] pt-40 pb-20 relative flex justify-center items-center mt-20">
      <Grid
        container
        className="text-white absolute rounded-none sm:rounded-lg -top-20 px-4  md:text-start text-center md:px-20 xl:px-40 mx-2 py-5  md:py-0 my-auto lg:gap-0 h-56 sm:h-40 gap-0 container bg-gradient-to-r to-[#ad5c47] from-[#c2774a] lg:mx-auto flex   items-center"
      >
        <Grid item xs={12} md={6}>
          <p className="mr-0 lg:mr-12  xl:mr-24 text-1xl lg:text-xl lg:text-start text-center">
            {" "}
            <span className="font-bold text-2xl lg:text-3xl font-octarineBold">
              {" "}
              Suscribete a nuestra newsletter{" "}
            </span>{" "}
            y recibe las últimas novedades
          </p>
        </Grid>
        <Grid
          item
          xs={12}
          md={6}
          className="flex items-center border-2 rounded-lg"
        >
          <input
            name="email"
            type="text"
            autoFocus
            value={emailToSuscribe.email}
            placeholder="Ingresa tu correo electrónico..."
            className="ml-10 bg-transparent w-full py-3 lg:py-4 outline-0 text-white"
            onChange={(e) =>
              setEmailToSuscribe({ ...emailToSuscribe, email: e.target.value })
            }
          ></input>
          <MailOutlineIcon
            onClick={sendEmail}
            className="text-white mr-4 cursor-pointer"
          />
        </Grid>
      </Grid>
      <Grid
        container
        columnSpacing={10}
        className="lg:text-start text-center container text-[#828282]"
      >
        <Grid md={4.5} xs={12} item>
          <div className="flex flex-col gap-4">
            <img
              src={logo}
              className="lg:w-[200px] w-[400px] mx-auto lg:mx-0"
              alt="logo"
            ></img>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Asperiores, quos.
            </p>
            <p>
              Desarrollado por{" "}
              <span className="underline text-white">Exhibirte</span>
            </p>
          </div>
        </Grid>
        <Grid md={2.5} xs={12} item>
          Empresa
        </Grid>
        <Grid md={2.5} xs={12} item>
          Cliente
        </Grid>
        <Grid md={2.5} xs={12} item>
          Servicios
        </Grid>
      </Grid>
    </div>
  );
};

export default Footer;
