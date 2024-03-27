import React, { useContext, useEffect, useState } from "react";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Divider,
  ListItemIcon,
  ListItemText,
  MenuItem,
  MenuList,
  Typography,
} from "@mui/material";
import {
  Cloud,
  ContentCopy,
  ContentCut,
  ContentPaste,
} from "@mui/icons-material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { getAllParents } from "../../../../utilities/Categories/Categories";
import { Link } from "react-router-dom";
import { UserContext } from "../../../../context/UserContext/UserContext";

export function MenuDrawer() {
  const { token } = useContext(UserContext);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllParents().then((res) => setCategories(res.payload));
  });

  const [isOpen, setIsOpen] = useState(false);

  // Función para prevenir el scroll cuando la sidebar está abierta
  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    toggleBodyScroll(!isOpen);
  };

  return (
    <div>
      <MenuIcon className="text-3xl cursor-pointer" onClick={toggleSidebar} />

      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen absolute  top-0 left-0 h-screen "
        ></div>
      )}
      <div
        className={`fixed top-0 right-0 md:w-[40%] sm:w-[60%] w-[80%] h-screen  bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="flex items-start justify-between">
            <div className="text-xl font-medium text-gray-900 b">
              Menu principal
            </div>

            <div className="ml-3 flex h-7 items-center">
              <button
                type="button"
                className="relative -m-2 p-2 text-black/[0.5] transition hover:text-black hover:scale-110"
                onClick={toggleSidebar}
              >
                <HighlightOffIcon fontSize="large"></HighlightOffIcon>
              </button>
            </div>
          </div>
          <hr className="mt-4" />
          <MenuList>
            {categories.map((category) => (
              <Link to={`/productos/${category.name}`} key={category._id}>
                <MenuItem
                  className="hover:text-brown"
                  disableRipple
                  style={{ marginBottom: "10px" }}
                  onClick={toggleSidebar}
                >
                  <h3 className="text-lg ">{category.name}</h3>
                </MenuItem>
              </Link>
            ))}

            <hr />
            <MenuItem
              disableRipple
              className="hover:text-brown"
              style={{ marginTop: "10px", marginBottom: "10px" }}
            >
              <ListItemIcon>
                <ShoppingCartOutlinedIcon />
              </ListItemIcon>
              <h3 className="text-lg ">Carrito</h3>
            </MenuItem>

            <Link to={`/${token ? "perfil" : "ingresar"}`}>
              <MenuItem
                disableRipple
                className="hover:text-brown"
                style={{ marginBottom: "10px" }}
                onClick={toggleSidebar}
              >
                <ListItemIcon>
                  <PersonOutlineOutlinedIcon />
                </ListItemIcon>
                <h3 className="text-lg ">{token ? "Perfil" : "Ingresar"}</h3>
              </MenuItem>
            </Link>
          </MenuList>
        </div>
      </div>
    </div>
  );
}
