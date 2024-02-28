import React, { useEffect, useState, useContext } from "react";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { Badge } from "@mui/material";

import LoginRegister from "../../LoginRegister/LoginRegister.jsx";

import { UserContext } from "../../../../context/UserContext/UserContext.jsx";
import { Navigate } from "react-router-dom";

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  fontSize: 10,
  color: "#080403",
  padding: theme.spacing(1),
  opacity: 0.9,
}));

export default function StackCart() {

  const { token } = useContext(UserContext);

  const [badgeVisible, setBadgeVisible] = useState(true);

  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen((cur) => !cur);

  const handleProfile = () => {

    window.location.href = "/#/perfil";

  };

  return (
    <div>
      <Stack direction="row" spacing={1}>
        <SearchOutlinedIcon
          sx={{
            fontSize: 22,
            margin: "auto",
            marginRight: 1,
            opacity: 0.9,
          }}
        />
        <PersonOutlineOutlinedIcon
          onClick={token ? handleProfile : handleOpen}
          sx={{
            fontSize: 22,
            margin: "auto",
            marginRight: 1,
            opacity: 0.9,
          }}
        />
        <LoginRegister open={open} handleOpen={handleOpen}></LoginRegister>
        <FavoriteBorderOutlinedIcon
          sx={{
            fontSize: 22,
            margin: "auto",
            marginRight: 1,
            opacity: 0.9,
          }}
        />
        <Badge
          badgeContent={4}
          sx={{
            ".MuiBadge-badge": {
              fontSize: "0.75rem",
              height: "16px",
              width: "16px",
              opacity: badgeVisible ? 1 : 0,
              transition: "opacity 0.3s ease",
              color: "white",
              backgroundColor: "black",
              borderRadius: "50%",

              "&::after": {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                content: '""',
              },
            },
          }}
        >
          <ShoppingCartOutlinedIcon
            sx={{
              fontSize: 22,
              margin: "auto",
              opacity: 0.9,
            }}
            onMouseOver={() => setBadgeVisible(false)}
            onMouseOut={() => setBadgeVisible(true)}
          />
        </Badge>
      </Stack>
    </div>
  );
}
