import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../../context/CartContext/Cartcontext";
import { useCartDrawer } from "../../../context/CartDrawerContext/CartDrawerContext";
import { Backdrop, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";

const BasicButton = ({
  icon,
  title,
  variant,
  fullWidth,
  full,
  small,
  product,
  handleOpen,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  let buttonClassesStyles = {
    primary:
      "bg-brown text-white hover:border-brown hover:bg-white hover:text-brown font-octarineBold rounded-md",
    invert:
      "hover:bg-white hover:text-black border-black bg-black text-white font-octarineBold",
    default:
      "border-black text-black hover:bg-black hover:text-white font-octarineBold",
  };
  const { toggleSidebar } = useCartDrawer();
  const { addProduct } = useContext(CartContext);

  const handleClick = () => {
    setIsLoading(true);
    if (product) {
      addProduct(product).then(() => {
        toggleSidebar();
        setIsLoading(false);
        handleOpen();
      });
    }
  };

  return full ? (
    <>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <button
        onClick={product && handleClick}
        className={`${fullWidth && "w-full"} ${
          variant ? buttonClassesStyles[variant] : buttonClassesStyles.default
        } transition duration-300 ease-in-out outline-none border-2 ${
          small ? "text-sm px-3 py-1" : "px-6 py-2"
        } `}
      >
        {icon}
        {title}
      </button>
    </>
  ) : (
    <Link to={"/proximamente"}>
      <button
        onClick={product && handleClick}
        className={`${fullWidth && "w-full"}   ${
          !variant
            ? "border-black text-gray-800 hover:bg-black hover:text-white font-octarineBold"
            : "border-white text-white hover:white hover:bg-white hover:text-black font-octarineBold"
        } transition duration-300 ease-in-out outline-none border-2  ${
          small ? "text-sm px-3 py-1" : "px-6 py-2"
        } `}
      >
        {icon}
        {title}
      </button>
    </Link>
  );
};

export default BasicButton;
