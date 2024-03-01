import React from "react";
import { Parallax } from "react-parallax";
import pageImg from "../../../../public/assets/imgs/Banners/furniture-home-banner-05.jpg";

const BreadCrumb = () => {
  return (
    <Parallax
      bgImage={pageImg}
      strength={500}
      bgImageStyle={{
        filter: "brightness(120%)",
        objectFit: "cover",
        objectPosition: "center center",
        height: "45vh",
      }}
      className="w-screen h-[50vh] flex justify-center items-center bg-no-repeat bg-cover bg-center bg-fixed bg-opacity-50 relative z-0"
    >
      <section className="flex flex-col w-screen" style={{ height: "29vh" }}>
        <h1
          className="text-5xl font-octarineBold text-black flex  justify-center items-center w-screen h-screen"
          style={{ marginTop: "5vh" }}
        >
          Perfíl
        </h1>
        <div
          className="text-base block text-center w-screen"
          style={{
            marginBottom: "3vh",
          }}
        >
          <ul className="inline-flex justify-center">
            <li>
              <a href="/" className="text-black hover:text-gray-300 mx-3">
                Inicio
              </a>
              •
            </li>
            <li className="text-gray-300 mx-3">Perfil</li>
          </ul>
        </div>
      </section>
    </Parallax>
  );
};

export default BreadCrumb;
