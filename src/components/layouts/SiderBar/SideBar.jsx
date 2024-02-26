import React from "react";

import {
  Drawer,
  Button,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemPrefix,
} from "@material-tailwind/react";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ProfileButtonNavBar from "../NavBar/ProfileButtonNavBar";

export function SiderBar() {
  const [open, setOpen] = React.useState(false);

  const closeDrawer = () => setOpen(false);
  const openDrawer = () => setOpen(true);

  return (
    <React.Fragment>
      <MenuRoundedIcon
        onClick={openDrawer}
        fontSize="large"
        sx={{ cursor: "pointer" }}
      ></MenuRoundedIcon>

      <Drawer
        open={open}
        onClose={closeDrawer}
        overlay={false}
        placement="left"
      >
        <div className="mb-2 flex items-center justify-between p-4">
          <Typography variant="h5" color="blue-gray">
            Easy Click
          </Typography>
          <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </IconButton>
        </div>
        <List>
          <ListItem>Hogar</ListItem>
          <ListItem>Exhibidores</ListItem>
          <ListItem>Mascotas</ListItem>
          <ListItem>Ventas por mayor</ListItem>
          <ListItem>
            <ProfileButtonNavBar />
          </ListItem>
        </List>
        <Button className="mt-3 ml-5" size="sm">
          Contacto
        </Button>
      </Drawer>
    </React.Fragment>
  );
}
