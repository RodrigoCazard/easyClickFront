import React from "react";

const ProfileButtonNavBar = ({ scrolled }) => {
  return (
    <button
      className={`${
        scrolled
          ? "text-black border-black  hover:bg-green/[0.5]  hover:border-green/[0]"
          : "text-white	border-white hover:bg-green  hover:border-green"
      } transition  font-bold bg-white/[.1]    py-1 px-6 border-2   rounded-lg font-octarineBold`}
    >
      Ingresar
    </button>
  );
};

export default ProfileButtonNavBar;
