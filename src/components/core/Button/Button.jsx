import React from "react";

const ButtonGreen = ({ title, link }) => {
  return (
    <button className=" transition hover:bg-green font-bold bg-white/[.1] hover:border-green text-white py-4 px-6 border-2 rounded-lg font-octarineBold text-base">
      {title}
    </button>
  );
};

export default ButtonGreen;
