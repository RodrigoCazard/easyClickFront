import React from "react";
import Img from "../../../../public/assets/imgs/logoEjemplo_coloreado.png";
import { Link } from "react-router-dom";
const ImgNavBar = () => {
  return (
    <Link to={"/"}>
      <img
        className="lg:w-52  h-fit cursor-pointer md:w-52 sm:w-44 w-36 "
        src={Img}
        alt="Logo"
      ></img>
    </Link>
  );
};

export default ImgNavBar;
