import React from "react";
import Img from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
const ImgNavBar = () => {
  return (
    <img
      className="lg:w-96 h-fit cursor-pointer md:w-52 sm:w-44 w-36 2xl:ml-[-20px] xl:ml-[-14px] lg:ml-[-10px]"
      src={Img}
      alt="Logo"
    ></img>
  );
};

export default ImgNavBar;
