import React from "react";
import { Badge } from "@material-tailwind/react";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";
const CartWidgetNavBar = () => {
  return (
    <div className="flex items-center">
      <Badge content="5" placement="top-end" className="bg-proRed font-bold">
        <div className=" ml-0 lg:ml-10 cursor-pointer">
          <ShoppingCartRoundedIcon fontSize="large" />
        </div>
      </Badge>
      <div className=" text-base ml-8 md:block hidden">
        <p>Carrito</p>
        <p className=" -mt-1 text-proRed font-bold text-lg whitespace-nowrap ">
          US$ 30
        </p>
      </div>
    </div>
  );
};

export default CartWidgetNavBar;
