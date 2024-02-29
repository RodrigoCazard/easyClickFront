import React from "react";

const BasicButton = ({ title }) => {
  return (
    <button className="border-black text-gray-800 hover:bg-black hover:text-white transition duration-300 ease-in-out outline-none border-2 px-6 py-2 ">
      {title}
    </button>
  );
};

export default BasicButton;
