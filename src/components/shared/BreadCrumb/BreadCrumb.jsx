import { Breadcrumbs } from "@mui/material";
import React from "react";
import { Parallax } from "react-parallax";

const BreadCrumb = () => {
  return (
    <Parallax
      bgImage="https://source.unsplash.com/random"
      strength={500}
      bgImageStyle={{
        filter: "brightness(120%)",
        objectFit: "cover",
        objectPosition: "center center",
      }}
    >
      <section className="container mx-auto flex items-center justify-between px-0  h-[70px] ">
        <h1 className="text-3xl font-octarineBold text-black ">Perfíl</h1>
        <Breadcrumbs separator=">">
          <a href="#" className="opacity-60 ">
            Inicio
          </a>
          <a className=" font-bold">Perfil</a>
        </Breadcrumbs>
      </section>
    </Parallax>
  );
};

export default BreadCrumb;
