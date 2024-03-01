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
import Footer from "../../components/layouts/Footer/Footer.jsx";

const Profile = () => {
  return (
    <div className="bg-white">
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
      <Footer />
    </div>
  );
};

export default Profile;
