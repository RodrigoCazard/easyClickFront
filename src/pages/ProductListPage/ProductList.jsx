import React, { useContext, useEffect, useState } from "react";
import { CircularProgress, Divider, Grid, Slider } from "@mui/material";
import ItemCard from "../../components/shared/Card/ItemCard";
import prodImg from "../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import prodImg2 from "../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import BasicButton from "../../components/core/Button/BasicButton";
import { Select } from "@material-tailwind/react";
import { getAllProducts } from "../../utilities/Products/Products";
import { Pagination } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  getAllParents,
  getChildrens,
} from "../../utilities/Categories/Categories";
import { useParams } from "react-router-dom";
import { ProductTitle } from "./ProductTitle";
import ErrorIcon from "@mui/icons-material/Error";
import { UserContext } from "../../context/UserContext/UserContext";
const NewCategoriaItem = ({
  item,
  activeFilters,
  setActiveFilters,
  setProducts,
  setPagination,
}) => {
  const [hover, setHover] = useState(false);
  const isFilterActive = activeFilters[item.type].includes(item.name);

  const handleClick = () => {
    // Verificar si el filtro ya está activo
    const isFilterActive = activeFilters[item.type].includes(item.name);

    // Actualizar el estado de activeFilters dependiendo de si el filtro estaba activo o no
    setActiveFilters((prevFilters) => ({
      ...prevFilters,
      [item.type]: isFilterActive
        ? prevFilters[item.type].filter((filter) => filter !== item.name)
        : [...prevFilters[item.type], item.name],
    }));
    setPagination({
      page: 1,
    });
  };

  return (
    <div
      className={`flex items-center gap-3 cursor-pointer group transition-all duration-300 ${
        isFilterActive &&
        "bg-black/[0.1] rounded-lg p-2 transition-all duration-300 "
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={handleClick}
    >
      <div
        className={`w-6  h-6 rounded-full text-[12px] flex justify-center items-center border ${
          !item.color && "border"
        }  border-black/[0.6] ${item.color}`}
        style={{ backgroundColor: item.color }}
      >
        {!isFilterActive && hover && (
          <span className={`${!item.variant ? "text-white" : "text-black"} `}>
            ✔
          </span>
        )}
        <span className={`${!item.variant ? "text-white" : "text-black"} `}>
          {" "}
          {isFilterActive ? "✔" : ""}
        </span>
      </div>
      <p className="text-sm text-greyLetter group-hover:text-brown">
        {item.name}
      </p>
    </div>
  );
};

export const ProductList = () => {
  const [columnNumber, setColumnNumber] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = React.useState([0, 100]);

  const { favoritesIds } = useContext(UserContext);

  const applyPriceFilter = () => {
    setActiveFilters((prevFilters) => ({
      ...prevFilters,
      minPrice: value[0] * 40,
      maxPrice: value[1] * 40,
    }));
  };

  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
    });
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleColumnNumber = (number) => {
    setColumnNumber(number);
  };

  const [newfilter, setNewFilter] = useState([
    {
      type: "color",
      color: "bg-[#DEB887]/[0.7]",
      name: "Natural",
    },
    {
      type: "color",
      color: "bg-[#87CEEB]/[0.7]",
      name: "Azúl",
    },
    {
      type: "color",
      color: "bg-[#333333]/[0.7]",
      name: "Negro",
    },
    {
      type: "color",
      color: "bg-[#FAEBD7]/[0.7]",
      name: "Blanco antiguo",
      variant: true,
    },
    { type: "size", name: "Pequeño", color: "bg-white", variant: true },
    { type: "size", name: "Mediano", color: "bg-white", variant: true },
    { type: "size", name: "Grande", color: "bg-white", variant: true },
    { type: "size", name: "Único", color: "bg-white", variant: true },
    { type: "news", name: "Nuevos", color: "bg-white", variant: true },
    { type: "sales", name: "Descuentos", color: "bg-white", variant: true },
  ]);
  const [products, setProducts] = useState([]);

  const [limit, setLimit] = useState(10);

  const [subCategories, setSubCategory] = useState("");

  const [pagination, setPagination] = useState({
    hasNextPage: true,
    hasPrevPage: false,
    nextPage: null,
    prevPage: null,
    page: 1,
    totalProducts: 0,
    totalPages: 0,
  });

  const handlePageChange = (newPage) => {
    if (pagination.page === newPage) return 0;
    setPagination((prevPagination) => ({
      ...prevPagination,
      page: newPage,
    }));
  };

  const { category } = useParams("category");

  let variant = false;

  if (category === "kids") {
    variant = true;
  }

  const [activeFilters, setActiveFilters] = useState({
    color: [],
    size: [],
    minPrice: "",
    maxPrice: "",
    sort: "",

    news: [],
    sales: [],
  });

  const [isOpen, setIsOpen] = useState(false);
  const handleSortByChange = (event) => {
    const newSortBy = event.target.value;
    setActiveFilters((prevFilters) => ({
      ...prevFilters,
      sort: newSortBy,
    }));
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setIsLoading(true);

    !category
      ? getAllProducts(limit, pagination.page, null, null, activeFilters).then(
          (res) => {
            setProducts([]); // Limpiar productos existentes antes de establecer los nuevos
            setPagination({
              hasNextPage: res.payload.hasNextPage,
              hasPrevPage: res.payload.hasPrevPage,
              nextPage: res.payload.nextPage,
              prevPage: res.payload.prevPage,
              page: res.payload.page,
              totalProducts: res.payload.totalDocs,
              totalPages: res.payload.totalPages,
            });
            setProducts(res.payload.docs); // Establecer los nuevos productos
            setIsLoading(false);
          }
        )
      : getAllProducts(
          limit,
          pagination.page,
          null,
          category,
          activeFilters
        ).then((res) => {
          setProducts([]); // Limpiar productos existentes antes de establecer los nuevos
          setPagination({
            hasNextPage: res.payload.hasNextPage,
            hasPrevPage: res.payload.hasPrevPage,
            nextPage: res.payload.nextPage,
            prevPage: res.payload.prevPage,
            page: res.payload.page,
            totalProducts: res.payload.totalDocs,
            totalPages: res.payload.totalPages,
          });
          setProducts(res.payload.docs); // Establecer los nuevos productos
          setIsLoading(false);
        });

    category
      ? getChildrens(category, null).then((res) => {
          setSubCategory(res);
        })
      : getAllParents().then((res) => {
          setSubCategory(res);
        });
  }, [pagination.page, activeFilters]);

  const [sideBarIsOpen, setSidebarIsOpen] = useState(false);

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const toggleSidebar = () => {
    setSidebarIsOpen(!sideBarIsOpen);
    toggleBodyScroll(!sideBarIsOpen);
  };

  return (
    <div className={`${variant && "font-bubbleGum"}`}>
      {sideBarIsOpen && (
        <div
          onClick={toggleSidebar}
          className="bg-black/[0.4] w-screen absolute z-50 top-0 left-0 h-[500%] "
        ></div>
      )}

      <div className="-mt-20">
        <div
          className={`px-5 py-10 fixed top-0 left-0 lg:w-[30%] md:w-[45%] sm:w-[65%] w-[75%] h-screen bg-white z-50 transform transition-transform duration-300 ease-in-out ${
            sideBarIsOpen ? "translate-x-0" : "-translate-x-full"
          } overflow-y-auto`}
        >
          <div
            className="absolute right-0 top-0 p-4 hover:scale-105 cursor-pointer transition duration-500"
            onClick={toggleSidebar}
          >
            <HighlightOffIcon fontSize="large" />
          </div>
          <h2 className="mb-4">Filtrar por Color</h2>
          <div className="flex flex-col gap-2 cursor-pointer">
            {newfilter
              .filter((item) => item.type === "color")
              .map((finalItem, index) => (
                <NewCategoriaItem
                  item={finalItem}
                  key={index * 8}
                  activeFilters={activeFilters}
                  setActiveFilters={setActiveFilters}
                  setProducts={setProducts}
                  setPagination={setPagination}
                ></NewCategoriaItem>
              ))}
          </div>
          <div className="my-5">
            <Divider variant="middle" />
          </div>
          <h2 className="mb-4">Filtrar por Tamaño</h2>
          <div className="flex flex-col gap-2 cursor-pointer">
            {newfilter
              .filter((item) => item.type === "size")
              .map((finalItem, index) => (
                <NewCategoriaItem
                  item={finalItem}
                  key={index * 5}
                  activeFilters={activeFilters}
                  setActiveFilters={setActiveFilters}
                ></NewCategoriaItem>
              ))}
          </div>
          <div className="my-5">
            <Divider variant="middle" />
          </div>
          <h2 className="mb-4">Otros Filtros</h2>
          <div className="flex flex-col gap-2 cursor-pointer">
            {newfilter
              .filter(
                (item) => (item.type !== "color") & (item.type !== "size")
              )
              .map((finalItem, index) => (
                <NewCategoriaItem
                  item={finalItem}
                  key={index * 2}
                  activeFilters={activeFilters}
                  setActiveFilters={setActiveFilters}
                ></NewCategoriaItem>
              ))}
          </div>
          <div className="my-5">
            <Divider variant="middle" />
          </div>
          <div className="mt-4 ">
            <h2 className="mb-4">Filtrar por precio</h2>
            <div className="w-[80%] ml-2">
              <Slider
                getAriaLabel={() => "Temperature range"}
                value={value}
                onChange={handleChange}
                sx={{
                  "& .MuiSlider-rail": {
                    backgroundColor: "rgba(0,0,0,0.4)",
                  },
                  "& .MuiSlider-track": {
                    backgroundColor: "black",
                    border: "1px solid black",
                  },
                  "& .MuiSlider-thumb": {
                    backgroundColor: "white",
                    border: "1px solid rgba(0,0,0,0.3)",
                  },
                  "& .MuiSlider-thumb:hover, .MuiSlider-thumb.Mui-focusVisible":
                    {
                      boxShadow: "none",
                    },
                  "& .MuiSlider-thumb.Mui-active": {
                    boxShadow: "none",
                  },
                }}
              />
            </div>
            <div className="flex justify-between items-center ">
              <p className="text-base text-greyLetter">
                Precio: ${value[0] * 40} - ${value[1] * 40}{" "}
              </p>
              <div className="mr-7" onClick={applyPriceFilter}>
                <BasicButton title={"Filtrar"} small full></BasicButton>
              </div>
            </div>
          </div>
        </div>
        <ProductTitle
          category={category}
          subCategories={subCategories}
        ></ProductTitle>
        <Grid container spacing={2}>
          <Grid item xs={2.5} className="hidden 2xl:block">
            <h2 className="mb-4">Filtrar por Color</h2>
            <div className="flex flex-col gap-2 cursor-pointer">
              {newfilter
                .filter((item) => item.type === "color")
                .map((finalItem, index) => (
                  <NewCategoriaItem
                    item={finalItem}
                    key={index * 8}
                    activeFilters={activeFilters}
                    setActiveFilters={setActiveFilters}
                    setProducts={setProducts}
                    setPagination={setPagination}
                  ></NewCategoriaItem>
                ))}
            </div>
            <div className="my-5">
              <Divider variant="middle" />
            </div>
            <h2 className="mb-4">Filtrar por Tamaño</h2>
            <div className="flex flex-col gap-2 cursor-pointer">
              {newfilter
                .filter((item) => item.type === "size")
                .map((finalItem, index) => (
                  <NewCategoriaItem
                    item={finalItem}
                    key={index * 5}
                    activeFilters={activeFilters}
                    setActiveFilters={setActiveFilters}
                  ></NewCategoriaItem>
                ))}
            </div>
            <div className="my-5">
              <Divider variant="middle" />
            </div>
            <h2 className="mb-4">Otros Filtros</h2>
            <div className="flex flex-col gap-2 cursor-pointer">
              {newfilter
                .filter(
                  (item) => (item.type !== "color") & (item.type !== "size")
                )
                .map((finalItem, index) => (
                  <NewCategoriaItem
                    item={finalItem}
                    key={index * 2}
                    activeFilters={activeFilters}
                    setActiveFilters={setActiveFilters}
                  ></NewCategoriaItem>
                ))}
            </div>
            <div className="my-5">
              <Divider variant="middle" />
            </div>
            <div className="mt-4 ">
              <h2 className="mb-4">Filtrar por precio</h2>
              <div className="w-[80%] ml-2">
                <Slider
                  getAriaLabel={() => "Temperature range"}
                  value={value}
                  onChange={handleChange}
                  sx={{
                    "& .MuiSlider-rail": {
                      backgroundColor: "rgba(0,0,0,0.4)",
                    },
                    "& .MuiSlider-track": {
                      backgroundColor: "black",
                      border: "1px solid black",
                    },
                    "& .MuiSlider-thumb": {
                      backgroundColor: "white",
                      border: "1px solid rgba(0,0,0,0.3)",
                    },
                    "& .MuiSlider-thumb:hover, .MuiSlider-thumb.Mui-focusVisible":
                      {
                        boxShadow: "none",
                      },
                    "& .MuiSlider-thumb.Mui-active": {
                      boxShadow: "none",
                    },
                  }}
                />
              </div>
              <div className="flex justify-between items-center ">
                <p className="text-base text-greyLetter">
                  Precio: ${value[0] * 40} - ${value[1] * 40}{" "}
                </p>
                <div className="mr-7" onClick={applyPriceFilter}>
                  <BasicButton title={"Filtrar"} small full></BasicButton>
                </div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12} lg={9.5}>
            <div className="flex justify-between flex-col lg:flex-row gap-4">
              <div onClick={toggleSidebar} className="2xl:hidden block ">
                <BasicButton
                  full
                  fullWidth
                  title={"Mostrar Filtros"}
                ></BasicButton>
              </div>
              <div className="flex items-center justify-center">
                {" "}
                <p className="text-sm  inline text-greyLetter ">
                  Mostrando{" "}
                  {Math.min(
                    (pagination.page - 1) * limit + 1,
                    pagination.totalProducts
                  )}
                  -{Math.min(pagination.page * limit, pagination.totalProducts)}{" "}
                  de {pagination.totalProducts} resultados
                </p>
                <div className="hidden 2xl:flex items-center">
                  <span className="mx-2 text-greyLetter/[0.5]"> |</span>
                  <button
                    onClick={() => handleColumnNumber(6)}
                    className="flex mr-3 "
                  >
                    <div
                      className={`${
                        columnNumber === 6 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                    <div
                      className={`${
                        columnNumber === 6 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                  </button>
                  <button
                    onClick={() => handleColumnNumber(4)}
                    className="flex mr-3"
                  >
                    <div
                      className={`${
                        columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                    <div
                      className={`${
                        columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                    <div
                      className={`${
                        columnNumber === 4 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                  </button>
                  <button
                    onClick={() => handleColumnNumber(3)}
                    className="flex "
                  >
                    <div
                      className={`${
                        columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                    <div
                      className={`${
                        columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>{" "}
                    <div
                      className={`${
                        columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>{" "}
                    <div
                      className={`${
                        columnNumber === 3 ? "bg-black/[0.6]" : "bg-black/[0.1]"
                      } w-[9px] h-5  mr-1 border border-black/[0.3]`}
                    ></div>
                  </button>
                </div>
              </div>
              <div className="relative inline-block">
                <div className="relative w-52">
                  <select
                    value={activeFilters.sort}
                    onChange={handleSortByChange}
                    onClick={toggleDropdown}
                    className=" text-greyLetter text-base outline-none w-52  p-2 hover:border-black appearance-none border border-black/[0.4] rounded-none"
                  >
                    <option value="default" className="">
                      Por defecto
                    </option>
                    <option
                      value="sale_price:desc"
                      className="hover:bg-greyLetter"
                    >
                      Precio Mayor
                    </option>
                    <option value="sale_price:asc">Precio Menor</option>
                    <option value="reviews.rate:desc">Popularidad</option>

                    <option value="discount:desc">Productos en Oferta</option>
                    <option value="date_created:desc">Productos Nuevos</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg
                      className={`h-6 w-6 transform transition-transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6.293 8.293a1 1 0 011.414 0L10 10.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div>
              {isLoading ? (
                <div className="w-100 h-[400px] flex justify-center items-center">
                  <CircularProgress color="warning"></CircularProgress>
                </div>
              ) : (
                <>
                  {products.length === 0 ? (
                    <div className="w-full flex justify-center h-96 items-center text-proRed flex-col">
                      <ErrorIcon sx={{ fontSize: "45px" }}></ErrorIcon>
                      <h3 className="text-2xl sm:text-4xl">
                        No existen productos
                      </h3>
                    </div>
                  ) : (
                    <div className="mt-10">
                      <Grid container spacing={2}>
                        {products?.map((product) => (
                          <Grid
                            item
                            xs={
                              width > 1560 ? columnNumber : width < 800 ? 12 : 6
                            }
                            key={`${product._id}a`}
                          >
                            <ItemCard
                              favorite={favoritesIds.includes(
                                String(product._id)
                              )}
                              key={product._id}
                              product={product}
                              paramId={product._id}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    </div>
                  )}
                </>
              )}
              <div className="w-100 flex justify-center">
                {!isLoading && pagination.totalPages !== 1 && (
                  <Pagination
                    showFirstButton
                    showLastButton
                    size="large"
                    count={pagination.totalPages}
                    page={pagination.page}
                    onChange={(event, newPage) => handlePageChange(newPage)}
                    color="primary"
                    sx={{
                      "& .Mui-selected": {
                        color: "white",
                      },
                      "& .MuiPaginationItem-root:not(.Mui-selected)": {
                        color: "black",
                      },
                      "& .MuiPaginationItem-page.Mui-selected": {
                        backgroundColor: "black",
                      },
                      "& .MuiPaginationItem-root:hover": {
                        backgroundColor: "#bf7940",
                        color: "white",
                      },
                    }}
                  />
                )}
              </div>
            </div>
          </Grid>
        </Grid>
      </div>
    </div>
  );
};
