import React, { useState } from "react";

import PersonIcon from "@mui/icons-material/Person";

import LoginRegister from "../LoginRegister/LoginRegister";

export default function ProfileButtonNavBar() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen((cur) => !cur);

  return (
    <>
      <div onClick={handleOpen} className="flex cursor-pointer">
        <PersonIcon />
        <p className="ml-2">Ingresar</p>
      </div>
      <LoginRegister open={open} handleOpen={handleOpen}></LoginRegister>
    </>
  );
}
