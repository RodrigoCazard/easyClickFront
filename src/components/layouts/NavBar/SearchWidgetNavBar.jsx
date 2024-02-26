import React from "react";

const SearchWidgetNavBar = () => {
  return (
    <form className="mx-auto w-full justify-center flex h-10 grow">
      <input
        type="text"
        className=" w-10/12 border-2 px-6 rounded-l-md border-brown bg-white/[.3] focus:bg-white/[.8]  duration-500  transition  text-black font-publicPlayRegular  bg-opacity outline-0"
        placeholder="Buscar en más de 200 productos..."
      />
      <button className="pointer px-5 rounded-r-lg text-white bg-brown  ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5 text-white"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </button>
    </form>
  );
};

export default SearchWidgetNavBar;
