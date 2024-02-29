import { Grid } from "@mui/material";
import React from "react";
import logo from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";

const Footer = () => {
  return (
    <div className="bg-[#232323] pt-40 pb-20 relative flex justify-center items-center mt-20">
      <div className="absolute rounded-lg -top-20    container h-40 bg-gradient-to-r from-red-400 to-pink-400 mx-auto flex justify-around items-center">
        <p>Join our newsletter and get 15% sale discount</p>
        <input className="ml-10"></input>
      </div>
      <Grid container className=" container mx-auto text-[#828282]">
        <Grid xs={4.5} item>
          <div className="flex flex-col gap-4">
            <img src={logo} width={200}></img>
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
