import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../../context/CartContext/Cartcontext";

const BasicButton = ({ title, variant, fullWidth, full, small, product }) => {
  let buttonClassesStyles = {
    primary:
      "bg-brown text-white hover:border-brown hover:bg-white hover:text-brown font-octarineBold rounded-md",
    invert:
      "hover:bg-white hover:text-black border-black bg-black text-white font-octarineBold",
    default:
      "border-black text-black hover:bg-black hover:text-white font-octarineBold",
  };

  const { addProduct } = useContext(CartContext);

  const handleClick = () => {
    if (product) {
      addProduct(product);
    } else {
      console.log("No hay producto");
    }
  };

  return full ? (
    <button
      onClick={handleClick}
      className={`${fullWidth && "w-full"} ${
        variant ? buttonClassesStyles[variant] : buttonClassesStyles.default
      } transition duration-300 ease-in-out outline-none border-2 ${
        small ? "text-sm px-3 py-1" : "px-6 py-2"
      } `}
    >
      {title}
    </button>
  ) : (
    <Link to={"/proximamente"}>
      <button
        onClick={handleClick}
        className={`${fullWidth && "w-full"}   ${
          !variant
            ? "border-black text-gray-800 hover:bg-black hover:text-white font-octarineBold"
            : "border-white text-white hover:white hover:bg-white hover:text-black font-octarineBold"
        } transition duration-300 ease-in-out outline-none border-2  ${
          small ? "text-sm px-3 py-1" : "px-6 py-2"
        } `}
      >
        {title}
      </button>
    </Link>
  );
};

export default BasicButton;
