import React from "react";
import PersonIcon from "@mui/icons-material/Person";
const ProfileButtonNavBar = ({ scrolled }) => {
  return (
    <button className="flex items-center space-x-2">
      <PersonIcon />
      <span>Ingresar</span>
    </button>
  );
};

export default ProfileButtonNavBar;
