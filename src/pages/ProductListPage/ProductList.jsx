import React, { useEffect, useState } from "react";
import { CircularProgress, Divider, Grid, Slider } from "@mui/material";
import ItemCard from "../../components/shared/Card/ItemCard";
import prodImg from "../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import prodImg2 from "../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import BasicButton from "../../components/core/Button/BasicButton";
import { Select } from "@material-tailwind/react";
import { getAllProducts } from "../../utilities/Products/Products";
import { Pagination } from "@mui/material";
import {
  getAllParents,
  getChildrens,
  getOne,
} from "../../utilities/Categories/Categories";
import { useParams } from "react-router-dom";
import { ProductTitle } from "./ProductTitle";

const NewCategoriaItem = ({ item }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="flex items-center gap-3 cursor-pointer group"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className={`w-6 h-6 rounded-full text-[12px] flex justify-center items-center border ${
          !item.color && "border"
        } text-black/[0.6] border-black/[0.6] ${item.color}`}
        style={{ backgroundColor: item.color }}
      >
        {hover && (
          <span className={`${!item.variant ? "text-white" : "text-black"}`}>
            &#10004;
          </span>
        )}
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
      name: "Azul",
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
    { type: "size", name: "Unico", color: "bg-white", variant: true },
  ]);
  const [products, setProducts] = useState([]);

  const [limit, setLimit] = useState(12);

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
    setProducts([]);
  };

  const { category } = useParams("category");

  useEffect(() => {
    setIsLoading(true);

    !category
      ? getAllProducts(limit, pagination.page, activeFilters).then((res) => {
          console.log(res);
          const uniqueProducts = new Set([...products]);
          setPagination({
            hasNextPage: res.payload.hasNextPage,
            hasPrevPage: res.payload.hasPrevPage,
            nextPage: res.payload.nextPage,
            prevPage: res.payload.prevPage,
            page: res.payload.page,
            totalProducts: res.payload.totalDocs,
            totalPages: res.payload.totalPages,
          });
          res.payload.docs.forEach((product) => {
            uniqueProducts.add(product);
          });

          setProducts(Array.from(uniqueProducts));
          setIsLoading(false);
        })
      : getAllProducts(
          limit,
          pagination.page,
          null,
          category,
          activeFilters
        ).then((res) => {
          const uniqueProducts = new Set([...products]);
          setPagination({
            hasNextPage: res.payload.hasNextPage,
            hasPrevPage: res.payload.hasPrevPage,
            nextPage: res.payload.nextPage,
            prevPage: res.payload.prevPage,
            page: res.payload.page,
            totalProducts: res.payload.totalDocs,
            totalPages: res.payload.totalPages,
          });
          res.payload.docs.forEach((product) => {
            uniqueProducts.add(product);
          });

          setProducts(Array.from(uniqueProducts));
          setIsLoading(false);
        });

    category
      ? getChildrens(category, null).then((res) => {
          setSubCategory(res);
        })
      : getAllParents().then((res) => {
          setSubCategory(res);
        });
    setIsLoading(false);
  }, [pagination.page]);

  const [sortBy, setSortBy] = useState("priceDesc");
  const [isOpen, setIsOpen] = useState(false);
  const handleSortByChange = (event) => {
    setSortBy(event.target.value);
    setIsOpen(false);
  };

  const [activeFilters, setActivefilters] = useState({
    color: "",
    size: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
    order: "",
    news: "",
    sales: "",
  });

  const { id } = useParams(":subCategory");
  useEffect(() => {
    setIsLoading(true);
    getAllProducts(limit, pagination.page, id, category).then((res) => {
      const uniqueProducts = new Set([...products]);
      setPagination({
        hasNextPage: res.payload.hasNextPage,
        hasPrevPage: res.payload.hasPrevPage,
        nextPage: res.payload.nextPage,
        prevPage: res.payload.prevPage,
        page: res.payload.page,
        totalProducts: res.payload.totalDocs,
        totalPages: res.payload.totalPages,
      });
      res.payload.docs.forEach((product) => {
        uniqueProducts.add(product);
      });

      setProducts(Array.from(uniqueProducts));
      setIsLoading(false);
    });
  }, [sortBy, activeFilters]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="-mt-20">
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
                  key={index}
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
                  key={index}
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
              <div className="mr-7">
                <BasicButton title={"Filtrar"} small full></BasicButton>
              </div>
            </div>
          </div>
        </Grid>

        <Grid item xs={12} lg={9.5}>
          <div className="flex justify-between flex-col lg:flex-row gap-4">
            <div className="2xl:hidden block ">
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
                <button onClick={() => handleColumnNumber(3)} className="flex ">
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
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={handleSortByChange}
                  onClick={toggleDropdown}
                  className=" text-greyLetter text-base outline-none w-52 p-2 hover:border-black appearance-none border border-black/[0.4] rounded-none"
                >
                  <option value="default" className="">
                    Por defecto
                  </option>
                  <option value="priceDesc" className="hover:bg-greyLetter">
                    Precio Mayor
                  </option>
                  <option value="priceAsc">Precio Menor</option>
                  <option value="popularity">Popularidad</option>
                  <option value="relevance">Relevancia</option>
                  <option value="discount">Productos en Oferta</option>
                  <option value="newest">Productos Nuevos</option>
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
                <CircularProgress></CircularProgress>
              </div>
            ) : (
              <div className="mt-10">
                <Grid container spacing={2}>
                  {products?.map((product) => (
                    <Grid
                      item
                      xs={width > 1560 ? columnNumber : width < 800 ? 12 : 6}
                      key={product._id}
                    >
                      <ItemCard
                        key={product._id}
                        product={product}
                        paramId={product._id}
                      />
                    </Grid>
                  ))}
                </Grid>
              </div>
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
  );
};
