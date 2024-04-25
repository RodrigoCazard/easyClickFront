import React, { useEffect, useState } from "react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { getAllProducts } from "../../../../utilities/Products/Products";
import ItemCard from "../../../shared/Card/ItemCard";
import { toast } from "react-toastify";
import { Backdrop, CircularProgress, Grid } from "@mui/material";
import BasicButton from "../../../core/Button/BasicButton";
import { Navigate, useNavigate } from "react-router-dom";

//el inverso es la clave de tu exito
const SearchDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(false);

  const [isLoading, setIsloading] = useState(false);

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const [isMobile, setIsMobile] = useState(false);

  const checkIsMobile = () => {
    setIsMobile(window.innerWidth <= 700);
  };

  useEffect(() => {
    checkIsMobile();

    window.addEventListener("resize", checkIsMobile);
    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  const navigate = useNavigate();
  const search = async () => {
    setIsloading(true);
    setSearchResults([]);
    if (searchQuery === "") {
      toast.error("Debe ingresar algo que buscar");
      setSearchError(false);
      setIsloading(false);
      return 0;
    }

    console.log("Búsqueda realizada:", searchQuery);
    const res = await getAllProducts(3, 1, null, null, {}, searchQuery);
    console.log(res);
    if (res.payload.docs.length === 0) {
      setSearchError(false);
      toast.error("No se encontraron resultados");
    } else {
      setSearchResults(res.payload.docs);
      setSearchError(true);
    }
    setSearchQuery("");
    setIsloading(false);
  };

  const searchNavigate = () => {
    if (isMobile) {
      navigate("/productos");
    } else {
      search();
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      search();
    }
  };

  const toggleSidebar = () => {
    toggleBodyScroll(!isOpen);
    setIsOpen(!isOpen);

    setSearchError(false);
  };

  return (
    <>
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
          className={`flex items-center justify-center absolute top-0  search h-[170px]  lg:h-[210px]   w-full left-0 bg-white z-20 transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <button
            className="p-4 absolute right-2 top-1 lg:right-6 lg:top-2 hover:text-black text-black/[0.5] hover:scale-110 transition"
            onClick={toggleSidebar}
          >
            <HighlightOffIcon fontSize="large" />
          </button>
          <div className={`transition-all w-[90%] lg:w-[50%] text-greyLetter `}>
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
                onClick={isMobile ? searchNavigate : search}
              >
                <SearchIcon />
              </button>
            </div>
          </div>
        </div>
        <Grid
          container
          columnSpacing={4}
          className={`${
            !searchError
              ? "lg:-translate-y-[850px] -translate-y-[810px]"
              : "translate-y-0"
          } lg:h-[850px]  h-[810px] bg-white w-full left-0 top-0 absolute transition-all duration-500 pt-[170px]  lg:pt-[220px] px-10 `}
        >
          {/* 2.4 */}
          {searchResults.map((product) => (
            <Grid key={product._id} item xs={2.4}>
              {" "}
              <ItemCard product={product} paramId={product._id} />
            </Grid>
          ))}
          <Grid item xs={12} className="flex items-center justify-center ">
            <div className="mb-6">
              <BasicButton title={"Ver mas resultados"} />
            </div>
          </Grid>
        </Grid>
      </div>
    </>
  );
};

export default SearchDrawer;
