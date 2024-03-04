import React, { useEffect, useState, useContext } from "react";

import Stack from "@mui/material/Stack";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { Badge } from "@mui/material";

import { UserContext } from "../../../../context/UserContext/UserContext.jsx";

import { SideBar } from "../../SiderBar/SideBar.jsx";
import SearchDrawer from "./SearchDrawer.jsx";
import { Navigate, useNavigate } from "react-router-dom";
export default function StackCart() {
  const navigate = useNavigate();

  const { token } = useContext(UserContext);

  const handleProfile = () => {
    navigate("/perfil");
  };

  const handleLoginRegister = () => {
    navigate("/ingresar");
  };

  return (
    <div className="ml-auto ">
      <Stack direction="row" spacing={2}>
        <SearchDrawer></SearchDrawer>

        <div className="hidden lg:block">
          <PersonOutlineOutlinedIcon
            onClick={token ? handleProfile : handleLoginRegister}
            sx={{
              fontSize: 22,

              opacity: 0.9,
              cursor: "pointer",
            }}
          />
        </div>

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
