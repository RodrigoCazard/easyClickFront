import React from "react";
import ButtonGreen from "../../core/Button/Button";

const HeroOverlay = () => {
  return (
    <div className=" absolute inset-0 z-10 mx-10 flex justify-center h-full flex-col  items-center">
      <div className=" lg:mt-[160px] lg:text-center md:text-start xs:text-center text-center container">
        <p className="2xl:text-8xl lg:text-7xl md:text-6xl sm:text-5xl text-4xl text-brown font-octarineBoldOblique">
          Hogar, mascotas y exhibidores
        </p>
        <p className=" mt-5 mb-14 lg:px-36 px-2 lg:text-2xl sm:text-xl text-lg  text-white font-publicPlayRegular">
          Apoyando el cuidado del medio ambiente, ofrecemos la alternativa para
          tu hogar más sencilla y económica del mercado{" "}
        </p>
        <ButtonGreen title="Ver Productos"></ButtonGreen>
      </div>
    </div>
  );
};

export default HeroOverlay;
