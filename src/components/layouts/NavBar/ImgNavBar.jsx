import React from "react";
import Img from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
const ImgNavBar = () => {
  return (
    <img
      className="lg:w-80  h-fit cursor-pointer md:w-52 sm:w-44 w-36 "
      src={Img}
      alt="Logo"
    ></img>
  );
};

export default ImgNavBar;
