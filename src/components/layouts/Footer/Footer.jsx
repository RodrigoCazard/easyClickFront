import { Grid } from "@mui/material";
import React from "react";
import logo from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

const Footer = () => {
  return (
    <div className="bg-[#232323] pt-40 pb-20 relative flex justify-center items-center mt-20">
      <Grid
        container
        className="text-white absolute rounded-lg -top-20 px-40    container h-40 bg-gradient-to-r to-[#ad5c47] from-[#c2774a] mx-auto flex justify-around items-center"
      >
        <Grid item xs={6}>
          <p className="mr-24 text-3xl">
            {" "}
            <span className="font-bold text-4xl">
              {" "}
              Join our newsletter{" "}
            </span>{" "}
            and get 15% sale discount
          </p>
        </Grid>
        <Grid item xs={6} className="flex items-center border-2 rounded-lg">
          <input
            placeholder="Ingresa tu correo electrónico..."
            className="ml-10 bg-transparent w-full py-4  outline-0 text-white"
          ></input>
          <MailOutlineIcon className="text-white mr-4" />
        </Grid>
      </Grid>
      <Grid container columnSpacing={10} className=" container text-[#828282]">
        <Grid xs={4.5} item>
          <div className="flex flex-col gap-4">
            <img src={logo} width={200} alt="logo"></img>
            <p>
              We create digital experiences for brands companies by using
              creativity.
            </p>
            <p>© Copyright 2024 Exhibirte</p>
          </div>
        </Grid>
        <Grid xs={2.5} item>
          b
        </Grid>
        <Grid xs={2.5} item>
          c
        </Grid>
        <Grid xs={2.5} item>
          d
        </Grid>
      </Grid>
    </div>
  );
};

export default Footer;
