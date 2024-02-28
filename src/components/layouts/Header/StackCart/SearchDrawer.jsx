import React, { useState } from "react";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
const SearchDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Función para prevenir el scroll cuando la sidebar está abierta
  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    toggleBodyScroll(!isOpen);
  };

  return (
    <div>
      <SearchOutlinedIcon
        onClick={toggleSidebar}
        sx={{
          fontSize: 22,

          opacity: 0.9,
          cursor: "pointer",
        }}
      />
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen absolute  top-0 left-0 h-screen "
        ></div>
      )}
      <div
        className={`absolute top-0  h-[400px] w-full left-0  bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button className="p-4" onClick={toggleSidebar}>
          Cerrar
        </button>
        Aquí va el contenido de la sidebar.
        <a href="a"></a>
      </div>
    </div>
  );
};

export default SearchDrawer;
