import {
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import React from "react";
import ProfileSection from "./ProfileSection";

import TestDeleteAddress from "../../components/layouts/LoginRegister/TestShowAddress.jsx";

const Profile = () => {
  return (
    <div className="bg-white">
      <h2 className="px-12 my-6 text-4xl">Perfil</h2>
      <Grid container className="container mx-auto mt-10 mb-20">
        <Grid item xs={4}>
          <List>
            <ListItem>
              <ListItemButton>
                <ListItemText primary="Mis datos" />
              </ListItemButton>
            </ListItem>
            <ListItem>
              <ListItemButton>
                <ListItemText primary="Mis direcciones" />
              </ListItemButton>
            </ListItem>
            <ListItem>
              <ListItemButton>
                <ListItemText primary="Historias de compras" />
              </ListItemButton>
            </ListItem>
            <ListItem>
              <ListItemButton>
                <ListItemText primary="Favoritos" />
              </ListItemButton>
            </ListItem>
          </List>
        </Grid>
        <Grid item xs={8} className="outline rounded">
          <ProfileSection title={"Test"} content={<TestDeleteAddress />} />
        </Grid>
      </Grid>
    </div>
  );
};

export default Profile;
