import React from "react";
import SearchIcon from "@mui/icons-material/Search";
const SearchWidgetNavBar = () => {
  return (
    <form className="mx-auto w-full justify-center flex h-10 grow">
      <button className="flex items-center space-x-2">
        <SearchIcon />
        <span>Buscar</span>
      </button>
    </form>
  );
};

export default SearchWidgetNavBar;
