import React, { useEffect, useState } from "react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { getAllProducts } from "../../../../utilities/Products/Products";
import ItemCard from "../../../shared/Card/ItemCard";

const SearchDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearch, setIsSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(false);

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const search = async () => {
    setIsSearch(true);
    console.log("Búsqueda realizada:", searchQuery);
    const res = await getAllProducts(5, 1, null, null, {}, searchQuery);
    console.log(res);
    if (res && res.payload && res.payload.docs.length === 0) {
      setSearchError(true);
      setIsSearch;
    } else {
      setSearchResults(res.payload.docs);
      setSearchError(true);
    }
    setSearchQuery("");
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      search();
    }
  };

  const toggleSidebar = () => {
    toggleBodyScroll(!isOpen);
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsSearch(false);
      setSearchError(false);
    }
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
          className="bg-black/[0.4] w-screen absolute top-0 left-0 h-screen"
        ></div>
      )}
      <div
        className={`flex items-center justify-center absolute top-0 h-[250px] transition-all lg:h-[400px] ${
          isSearch && "lg:h-[600px]"
        }  w-full left-0 bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          className="p-4 absolute right-2 top-1 lg:right-6 lg:top-2 hover:text-black text-black/[0.5] hover:scale-110 transition"
          onClick={toggleSidebar}
        >
          <HighlightOffIcon fontSize="large" />
        </button>
        <div
          className={`${
            searchError
              ? "absolute -translate-y-48 transition-all duration-500"
              : "-translate-y-0 transition-all duration-500"
          } w-[90%] lg:w-[50%] text-greyLetter `}
        >
          <p className="mb-5">¿Qué estás buscando?</p>
          <div className="relative">
            <input
              className="w-full outline-none border-b pb-2 border-black text-black text-xl"
              placeholder="Ingresa lo que buscas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyPress}
            ></input>
            <button
              className="text-black absolute right-0 top-1/2 -translate-y-1/2"
              onClick={search}
            >
              <SearchIcon />
            </button>
          </div>
        </div>
        {/* <div>
          {searchResults.map((product) => (
            <ItemCard
              key={product._id}
              product={product}
              paramId={product._id}
            />
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default SearchDrawer;
