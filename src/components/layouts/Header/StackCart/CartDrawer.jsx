import React, { useState, useEffect, useContext } from "react";

import img1 from "../../../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import img2 from "../../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Badge } from "@mui/material";
import BasicButton from "../../../core/Button/BasicButton";
import { CartContext } from "../../../../context/CartContext/Cartcontext";
import { useCartDrawer } from "../../../../context/CartDrawerContext/CartDrawerContext";
const CartDrawer = () => {
  const { currentCart } = useContext(CartContext);

  const { toggleSidebar } = useCartDrawer();

  // useEffect(() => {
  //   console.log(currentCart);
  // }, []);

  // const [isOpen, setIsOpen] = useState(false);

  // const toggleBodyScroll = (lock) => {
  //   if (lock) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "visible";
  //   }
  // };

  // const toggleSidebar = () => {
  //   setIsOpen(!isOpen);
  //   toggleBodyScroll(!isOpen);
  // };

  return (
    <div>
      <div onClick={toggleSidebar}>
        <Badge
          badgeContent={currentCart?.totals?.total_quantity}
          sx={{
            ".MuiBadge-badge": {
              zIndex: 0,
              backgroundColor: "black",
              color: "white",
            },
          }}
        >
          <ShoppingCartOutlinedIcon
            className="hover:scale-110 transform transition-transform duration-300 ease-in-out"
            sx={{
              fontSize: 28,
              opacity: 0.9,
              cursor: "pointer",
            }}
          />
        </Badge>
      </div>
    </div>
  );
};

export default CartDrawer;
