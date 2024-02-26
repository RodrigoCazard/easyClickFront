import React from "react";
import {
  Drawer,
  Button,
  Typography,
  IconButton,
  Input,
} from "@material-tailwind/react";

import SearchIcon from "@mui/icons-material/Search";
export default function DrawerDefault() {
  const [open, setOpen] = React.useState(false);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  return (
    <React.Fragment>
      <button onClick={openDrawer} className="flex items-center space-x-2">
        <SearchIcon />
        <span>Buscar</span>
      </button>

      <Drawer
        open={open}
        onClose={closeDrawer}
        className="p-4 "
        placement="top"
        size={94}
      >
        <div className="mt-2">
          <Input label="Buscar" icon={<SearchIcon />} size="lg" />
        </div>
      </Drawer>
    </React.Fragment>
  );
}
