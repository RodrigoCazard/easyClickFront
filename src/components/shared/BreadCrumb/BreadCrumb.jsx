import { Breadcrumbs } from "@mui/material";
import React from "react";
import { Parallax } from "react-parallax";

const BreadCrumb = () => {
  return (
    <div className="bg-black">
      <section className="container mx-auto flex items-center justify-between px-0  h-[70px] ">
        <h1 className="text-3xl font-octarineBold text-white ">
          Nuestros productos
        </h1>
        <Breadcrumbs separator=">" className="text-white">
          <a href="#" className="opacity-60  text-white ">
            Inicio
          </a>
          <a className=" font-bold text-white">Productos</a>
        </Breadcrumbs>
      </section>
    </div>
  );
};

export default BreadCrumb;
