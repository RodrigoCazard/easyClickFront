import {
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import React, { useState } from "react";
import ProfileSection from "./ProfileSection";

import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PowerSettingsNewOutlinedIcon from "@mui/icons-material/PowerSettingsNewOutlined";

// import TestDeleteAddress from "../../components/layouts/LoginRegister/TestShowAddress.jsx";
import Footer from "../../components/layouts/Footer/Footer.jsx";
import { ListItemPrefix } from "@material-tailwind/react";

const ProfileList = ({ handleChangePage, pageState }) => {
  const pages = [
    {
      index: 1,
      title: "Panel principal",
      icon: <Person2OutlinedIcon></Person2OutlinedIcon>,
    },
    { index: 2, title: "Ordenes", icon: <ReceiptLongOutlinedIcon /> },
    {
      index: 3,
      title: "Direcciones",
      icon: <LocalShippingOutlinedIcon></LocalShippingOutlinedIcon>,
    },
    {
      index: 4,
      title: "Datos personales",
      icon: <ManageAccountsOutlinedIcon></ManageAccountsOutlinedIcon>,
    },
    {
      index: 5,
      title: "Favoritos",
      icon: <FavoriteBorderOutlinedIcon></FavoriteBorderOutlinedIcon>,
    },
  ];

  return (
    <List className="bg-black/[0.03]">
      {pages.map((page) => (
        <>
          <ListItem
            key={page.index}
            className={`my-1  ${
              pageState === page.index ? "text-brown" : "text-black"
            }`}
          >
            <ListItemButton
              onClick={() => {
                handleChangePage(page.index);
              }}
            >
              <ListItemPrefix>{page.icon}</ListItemPrefix>
              <ListItemText primary={page.title} />
            </ListItemButton>
          </ListItem>
          <Divider variant="middle" className="opacity-50"></Divider>
        </>
      ))}
      <ListItem key={6}>
        <ListItemButton>
          <ListItemPrefix>
            <PowerSettingsNewOutlinedIcon></PowerSettingsNewOutlinedIcon>{" "}
          </ListItemPrefix>
          <ListItemText primary="Cerrar sesion" />
        </ListItemButton>
      </ListItem>
    </List>
  );
};
export const Profile = () => {
  const [page, setPage] = useState(1);

  const pages = {
    1: <ProfileSection content={<div>a</div>} />,
    2: <ProfileSection content={<>b</>} />,
    3: <ProfileSection content={<>c</>} />,
    4: <ProfileSection content={<>d</>} />,
    5: <ProfileSection content={<>e</>} />,
  };

  const handleChangePage = (page) => {
    setPage(page);
  };

  return (
    <Grid container className="container mx-auto " columnSpacing={10}>
      <Grid item xs={3.5}>
        <ProfileList handleChangePage={handleChangePage} pageState={page} />
      </Grid>
      <Grid item xs={7.5} className="rounded ">
        {pages[page]}
      </Grid>
    </Grid>
  );
};
