import React, { useContext, useState } from "react";

import PersonIcon from "@mui/icons-material/Person";

import LoginRegister from "../LoginRegister/LoginRegister";
import { UserContext } from "../../../context/UserContext/UserContext";

export default function ProfileButtonNavBar() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen((cur) => !cur);

  const { token } = useContext(UserContext);

  return (
    <>
      <div onClick={handleOpen} className="flex cursor-pointer">
        <PersonIcon />
        <p className="ml-2">{!token ? "Ingresar" : "Perfil"}</p>
      </div>
      <LoginRegister open={open} handleOpen={handleOpen}></LoginRegister>
    </>
  );
}
