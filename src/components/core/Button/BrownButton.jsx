import React from "react";

const BrownButton = ({ title, link }) => {
  return (
    <button className=" transition hover:bg-brown font-bold bg-brown/[.4] hover:border-black  text-black py-4 px-6 border-2  rounded-lg">
      {title}
    </button>
  );
};

export default BrownButton;
