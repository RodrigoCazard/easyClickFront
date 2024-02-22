import React from "react";
import Img from "../../../assets/logoEjemplo_coloreado.png";
const ImgNavBar = () => {
  return (
    <img
      className="lg:w-96 h-fit cursor-pointer md:w-52 sm:w-44 w-36"
      src={Img}
    ></img>
  );
};

export default ImgNavBar;
