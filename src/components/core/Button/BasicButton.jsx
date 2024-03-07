import React from "react";
import { Link } from "react-router-dom";

const BasicButton = ({ title, variant, fullWidth, full }) => {
  let buttonClassesStyles = {
    primary:
      "bg-brown text-white hover:border-brown hover:bg-white hover:text-brown font-octarineBold rounded-md",
    secondary:
      "border-gray-500 text-gray-500 bg-gray-200 hover:bg-gray-300 hover:text-gray-700 font-octarineBold",
    default:
      "border-black text-black hover:bg-black hover:text-white font-octarineBold",
  };

  return full ? (
    <button
      className={`${fullWidth && "w-full"} ${
        variant ? buttonClassesStyles[variant] : buttonClassesStyles.default
      } transition duration-300 ease-in-out outline-none border-2 px-6 py-2`}
    >
      {title}
    </button>
  ) : (
    <Link to={"/proximamente"}>
      <button
        className={`${fullWidth && "w-full"}   ${
          !variant
            ? "border-black text-gray-800 hover:bg-black hover:text-white font-octarineBold"
            : "border-white text-white hover:white hover:bg-white hover:text-black font-octarineBold"
        } transition duration-300 ease-in-out outline-none border-2 px-6 py-2 `}
      >
        {title}
      </button>
    </Link>
  );
};

export default BasicButton;
