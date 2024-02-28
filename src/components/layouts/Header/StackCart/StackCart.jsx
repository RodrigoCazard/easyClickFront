import React, { useEffect, useState, useContext } from "react";

import Stack from "@mui/material/Stack";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { Badge } from "@mui/material";

import LoginRegister from "../../LoginRegister/LoginRegister.jsx";

import { UserContext } from "../../../../context/UserContext/UserContext.jsx";

import { Drawer, Input } from "@material-tailwind/react";

import { SideBar } from "../../SiderBar/SideBar.jsx";
import SearchDrawer from "./SearchDrawer.jsx";

export default function StackCart() {
  const { token } = useContext(UserContext);

  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen((cur) => !cur);

  const handleProfile = () => {
    window.location.href = "/#/perfil";
  };

  return (
    <div className="ml-auto ">
      <Stack direction="row" spacing={2}>
        <SearchDrawer></SearchDrawer>

        <div className="hidden lg:block">
          <PersonOutlineOutlinedIcon
            onClick={token ? handleProfile : handleOpen}
            sx={{
              fontSize: 22,

              opacity: 0.9,
              cursor: "pointer",
            }}
          />
        </div>

        <LoginRegister open={open} handleOpen={handleOpen}></LoginRegister>

        <div className="hidden lg:block">
          {" "}
          <FavoriteBorderOutlinedIcon
            sx={{
              fontSize: 22,

              opacity: 0.9,
              cursor: "pointer",
            }}
          />
        </div>
        <div>
          <Badge
            badgeContent={4}
            sx={{
              ".MuiBadge-badge": {
                zIndex: 0,
                backgroundColor: "black",
                color: "white",
              },
            }}
          >
            <ShoppingCartOutlinedIcon
              sx={{
                fontSize: 22,

                opacity: 0.9,
                cursor: "pointer",
              }}
            />
          </Badge>
        </div>
        <div className="lg:hidden block">
          <SideBar></SideBar>
        </div>
      </Stack>
    </div>
  );
}
