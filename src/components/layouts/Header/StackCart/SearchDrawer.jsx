import React, { useEffect, useState, useContext } from "react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { getAllProducts } from "../../../../utilities/Products/Products";
import ItemCard from "../../../shared/Card/ItemCard";
import { toast } from "react-toastify";
import { Backdrop, CircularProgress, Grid } from "@mui/material";
import BasicButton from "../../../core/Button/BasicButton";
import { Navigate, useNavigate } from "react-router-dom";
import useScreenSize from "../../../../hooks/useScreenSize/useScreenSize";
import { ProductContext } from "../../../../context/ProductContext/ProductContext";

const SearchDrawer = () => {

  const { searchProducts, getSearchProducts } = useContext(ProductContext);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [limit, setLimit] = useState(5);

  const screenSize = useScreenSize();

  const isWindow = {

    desktopXl: {
      active: screenSize.width > 1536,
      limit: 5
    },
    desktop: {
      active: screenSize.width <= 1536 && screenSize.width > 1024,
      limit: 4
    },
    tablet: {
      active: screenSize.width > 768 && screenSize.width <= 1024,
      limit: 3
    },
    mobile: {
      active: screenSize.width <= 768,
      limit: 2
    }

  }

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const navigate = useNavigate();

  const checkIsMobile = () => {
    setIsMobile(screenSize.width <= 800);
    console.log(isMobile);

  };

  const changeLimit = () => {

    const whichWindow = Object.keys(isWindow).find((key) => isWindow[key].active);

    setLimit(isWindow[whichWindow].limit);

    console.log("Limit:", limit);

  };

  useEffect(() => {

    const result = searchApi();

    if (!result.status) {
      toast.error(result.error);
    }

    setSearchError(result.status);

  }, [limit]);

  useEffect(() => {
    checkIsMobile();
    changeLimit();
    window.addEventListener("resize", checkIsMobile);
    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  });

  const searchApi = async () => {

    const params = {
      limit: limit ? limit : 5,
      page: 1,
      search: searchQuery ? searchQuery : undefined,
    }

    const res = await getSearchProducts(params);

    if (res.errors) {
      toast.error(res.errors);
      setSearchError(false);
    }

    setSearchResults(res.products);

    setSearchQuery("");

    const status = res.products?.length > 0;

    return {
      message: "Búsqueda realizada correctamente",
      status: status,
      error: !status ? "No se han encontraron resultados" : null,
    };

  };

  const search = async () => {
    setIsloading(true);
    setSearchResults([]);
    if (searchQuery === "") {
      toast.error("Debe ingresar algo que buscar");
      setSearchError(false);
      setIsloading(false);
      return;
    }

    console.log("Búsqueda realizada:", searchQuery);
    const result = await searchApi();

    if (!result.status) {
      toast.error(result.error);
    }

    setSearchError(result.status);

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
          className={`flex items-center justify-center absolute top-0  search h-[170px]  lg:h-[210px]   w-full left-0 bg-white z-20 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-y-0" : "-translate-y-full"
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
          className={`${!searchError
            ? "lg:-translate-y-[720px] -translate-y-[680px]"
            : "translate-y-0"
            } lg:h-[720px]  h-[680px] bg-white w-full left-0 top-0 absolute transition-all duration-500 pt-[170px]  lg:pt-[220px] px-10 overflow-hidden `}
        >
          {searchResults?.map((product) => (
            <Grid key={product._id} item xl={2.4} lg={3} md={4} sm={6} xs={12}>
              {" "}
              <ItemCard product={product} paramId={product._id} />
            </Grid>
          ))}

        </Grid>
        {/* Quiero hacer que este grid aparezca por debajo del grid anterior */}
        <Grid
          container
          className={`${!searchError
            ? "lg:-translate-y-[1320px] -translate-y-[1280px]"
            : "translate-y-0"
            } lg:h-[720px]  h-[680px] bg-white w-full left-0 top-0 absolute transition-all duration-500 px-10 overflow-hidden `}
        >
          <Grid item xs={12} className="flex justify-center ">
            <div className="mb-6 absolute bottom-0">
              <BasicButton title={"Ver mas resultados"} />
            </div>
          </Grid>


        </Grid>
      </div>
    </>
  );
};

export default SearchDrawer;
