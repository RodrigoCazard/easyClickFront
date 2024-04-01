import React, { useState } from "react";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";

const SearchDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const search = () => {
    setIsOpen(false);
    console.log("Búsqueda realizada:", searchQuery);
    setSearchQuery("");
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      search();
    }
  };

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
    setSearchQuery("");
  };

  return (
    <div>
      <SearchOutlinedIcon
        onClick={toggleSidebar}
        className="hover:scale-110 transform transition-transform duration-300 ease-in-out"
        sx={{
          fontSize: 31,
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
        className={` flex items-center justify-center absolute top-0  h-[250px] lg:h-[400px] w-full left-0  bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          className="p-4 absolute right-2 top-1 lg:right-6 lg:top-2 hover:text-black text-black/[0.5] hover:scale-110 transition"
          onClick={toggleSidebar}
        >
          <HighlightOffIcon fontSize="large" />
        </button>
        <div className="w-[90%] lg:w-[50%]  text-greyLetter">
          <p className="mb-5">Que estas buscando?</p>
          <div className="relative">
            <input
              className=" w-full outline-none border-b pb-2 border-black text-black text-xl "
              placeholder="Ingresa lo que buscas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyPress}
            ></input>
            <button
              className="text-black absolute right-0 top-1/2 -translate-y-1/2 "
              onClick={search}
            >
              {" "}
              <SearchIcon></SearchIcon>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchDrawer;
