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
      <section className="flex flex-col h-[40vh] min-h-[200px] justify-center items-center ">
        <div className="">
          <h1 className="text-5xl font-octarineBold text-black mb-5">Perfíl</h1>

          <Breadcrumbs separator=">">
            <a href="#" className="opacity-60 text-base">
              Inicio
            </a>
            <a className="text-base font-bold">Perfil</a>
          </Breadcrumbs>
        </div>
      </section>
    </Parallax>
  );
};

export default BreadCrumb;
