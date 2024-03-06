import React, { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";

export function MenuDrawer() {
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
      <MenuIcon className="text-3xl cursor-pointer" onClick={toggleSidebar} />

      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen absolute  top-0 left-0 h-screen "
        ></div>
      )}
      <div
        className={`fixed top-0 right-0 md:w-[40%] sm:w-[60%] w-[80%] h-screen  bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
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
}
