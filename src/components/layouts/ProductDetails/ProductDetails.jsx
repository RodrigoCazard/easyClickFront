import React, { useContext, useEffect, useState } from "react";
import { CircularProgress, Grid, Rating } from "@mui/material";

import ProductCounter from "./ProductCounter";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import ProductFullSlider from "./ProductFullSlider";
import Section from "../Section/Section";
import { Link, useParams } from "react-router-dom";
import { globalFetch } from "../../../hooks/useFetch/useFetch";

import { CartContext } from "../../../context/CartContext/Cartcontext.jsx";

const ProductDetails = ({ variant, paramId, handleOpen }) => {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [availableColors, setAvailableColors] = useState([]);
  const [originalPrice, setOriginalPrice] = useState(0);
  const [productPrice, setProductPrice] = useState(0);
  const [noStock, setNoStock] = useState("");
  const [stock, setStock] = useState(0);
  const [selectedColorHex, setSelectedColorHex] = useState("");
  const [imageIndexes, setImageIndexes] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const { currentCart } = useContext(CartContext);

  const { id } = useParams();

  const [product, setProduct] = useState({
    category: "",
    name: "",
    sizes: [],
    description: "",
    code: "",
    imgs: [],
    discount: 0,
    status: true,
    _id: "",
    rate: 0,
  });

  useEffect(() => {
    setIsLoading(true);
    const finalId = id || paramId;
    globalFetch(`/products/getOne/${finalId}`, "GET").then((res) => {
      setProduct({
        _id: res.payload._id,
        category: res.payload.category.name,
        name: res.payload.title,
        description: res.payload.description,
        code: res.payload.code,
        sizes: res.payload.sizes,
        imgs: res.payload.images,
        discount: res.payload.discount,
        status: res.payload.status,
        rate: res.payload.reviews.rate,
      });

      const firstSize = res.payload.sizes[0]?.size;
      const firstColor = res.payload.sizes[0]?.variants[0]?.color;
      const firstColorHex = res.payload.sizes[0]?.variants[0]?.colorHex;
      const firstStock = res.payload.sizes[0]?.variants[0]?.stock;
      setSelectedSize(firstSize);
      setSelectedColor(firstColor);
      setSelectedColorHex(firstColorHex);
      setStock(firstStock);

      setAvailableColors(
        res.payload.sizes[0]?.variants?.map((variant) => ({
          name: variant.color,
          hex: variant.colorHex,
        }))
      );
      setProductPrice(res.payload.sizes[0]?.price);
      setOriginalPrice(res.payload.sizes[0]?.price);
      setNoStock(res.payload.sizes[0]?.variants[0].status);

      const discount = res.payload.discount;
      if (discount !== 0) {
        const originalPrice = res.payload.sizes[0]?.price;
        const discountAmount = (originalPrice * discount) / 100;
        const discountedPrice = originalPrice - discountAmount;

        setProductPrice(discountedPrice);
      }

      setIsLoading(false);
    });
  }, [id, currentCart]);

  useEffect(() => {
    if (selectedColor && selectedSize) {
      handleStockClick(selectedColor, selectedSize);
    }
  }, [selectedColor, selectedSize]);

  const handleColorClick = (colorName, colorHex, stock) => {
    setSelectedColor(colorName);
    setSelectedColorHex(colorHex);
    setStock(stock);
  };

  const handleSizeClick = (sizeName) => {
    setAvailableColors(
      product.sizes
        .find((product) => product.size === sizeName)
        .variants.map((variant) => ({
          name: variant.color,
          hex: variant.colorHex,
        }))
    );

    setSelectedSize(sizeName);
    const colorName = product.sizes.find((product) => product.size === sizeName)
      .variants[0].color;
    const colorHex = product.sizes.find((product) => product.size === sizeName)
      .variants[0].colorHex;
    const stock = product.sizes.find((product) => product.size === sizeName)
      .variants[0].stock;
    setSelectedColor(colorName);
    setSelectedColorHex(colorHex);
    setStock(stock);
  };

  const handleStockClick = (colorName, sizeName) => {
    setNoStock(
      product.sizes
        .find((i) => i.size === sizeName)
        .variants.find((i) => i.color === colorName)?.status
    );
    updatePriceForSelection(sizeName);

    handleImageIndex(product.imgs.findIndex((img) => img.color === colorName));
  };

  const handleImageIndex = (index) => {
    setImageIndexes(index);
  };

  const updatePriceForSelection = (sizeName) => {
    const size = product?.sizes.find((i) => i.size === sizeName);
    if (size) {
      const discount = product.discount;
      const originalPrice = size.price;
      setOriginalPrice(originalPrice);

      const discountAmount = (originalPrice * discount) / 100;
      const discountedPrice = originalPrice - discountAmount;

      setProductPrice(discountedPrice);
    }
  };

  return (
    <div>
      {isLoading ? (
        <div className="flex justify-center">
          <CircularProgress color="warning"></CircularProgress>
        </div>
      ) : (
        <Grid container spacing={!variant ? { md: 2, lg: 10 } : { md: 2 }}>
          <Grid item xs={12} md={!variant ? 7 : 5.5}>
            <ProductFullSlider
              variant={variant}
              imgs={product.imgs}
              discount={product.discount !== 0 ? product.discount : null}
              imageIndexes={imageIndexes}
            ></ProductFullSlider>
          </Grid>
          <Grid item xs={12} md={!variant ? 5 : 6.5}>
            <div
              className={` md:mt-0 mt-0 flex-col flex ${
                !variant ? "gap-14" : "gap-4"
              }  px-5 py-2`}
            >
              <div>
                <div className="flex justify-between mb-2 flex-wrap gap-2">
                  <Link
                    to={`/producto/${paramId || id}`}
                    className="text-5xl hover:text-brown font-bold text-black mb-2 cursor-pointer"
                  >
                    {product.name}
                  </Link>
                  {!variant && (
                    <Rating
                      name="half-rating-read"
                      defaultValue={product.rate}
                      precision={0.1}
                      readOnly
                    />
                  )}
                </div>
                <div
                  className={`flex justify-between flex-wrap items-center gap-4 text-greyLetter ${
                    !variant ? "text-lg" : "text-base"
                  }`}
                >
                  <p className="text-2xl text-black font-bold">
                    {product.discount !== 0 && (
                      <span className="line-through mr-2 text-greyLetter font-light">
                        {originalPrice && originalPrice.toFixed(2)}
                      </span>
                    )}
                    ${productPrice && productPrice.toFixed(2)}
                  </p>
                  {!variant && (
                    <p className="text-sm">
                      {" "}
                      <span className="text-black  mr-1">SKU:</span>
                      {product.code}
                    </p>
                  )}
                </div>
                {!product.status && (
                  <div className="mt-4">
                    <p className="bg-proRed text-center py-2 px-5 text-base ">
                      No hay stock disponible
                    </p>
                    <small className="text-sm text-greyLetter hover:text-brown cursor-pointer block mt-2">
                      Consulte para saber más
                    </small>
                  </div>
                )}
                {product.status && !noStock && (
                  <div className="mt-4">
                    <p className="bg-proRed text-center py-2 px-5 text-base ">
                      No hay stock disponible de este color
                    </p>
                    <small className="text-sm text-greyLetter hover:text-brown cursor-pointer block mt-2">
                      Consulte para saber más
                    </small>
                  </div>
                )}
              </div>

              <p
                className={`text-greyLetter   font-sans ${
                  !variant ? "text-lg" : "text-base"
                }`}
              >
                {product.description}
              </p>
              <div>
                <div className="mb-2 flex items-center">
                  <p className="mr-[22px] text-lg  font-sans ">Tamaño </p>
                  <div className="flex gap-5">
                    {product?.sizes?.map((i) => (
                      <div
                        key={i.size}
                        className={`relative border-2  text-sm w-9 h-9 rounded-full flex justify-center items-center cursor-pointer ${
                          selectedSize === i.size
                            ? "border-black/[0.5] text-black"
                            : "text-greyLetter"
                        }`}
                        onClick={() => handleSizeClick(i.size)}
                      >
                        {i.size[0]}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`${!variant ? "mb-5" : "mb-2"} flex items-center`}
                >
                  <p className="mr-2 sm:mr-11 text-lg  font-sans ">Color</p>
                  <div className="flex gap-2 sm:gap-5">
                    {availableColors?.map((color) => (
                      <div
                        key={color.name}
                        className={`relative rounded-full w-9 h-9 cursor-pointer`}
                        style={{ backgroundColor: color.hex }}
                        onClick={() =>
                          handleColorClick(
                            color.name,
                            color.hex,
                            product.sizes
                              .find((i) => i.size === selectedSize)
                              .variants.find((i) => i.color === color.name)
                              .stock
                          )
                        }
                      >
                        {selectedColor === color.name && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M17.293 5.293a1 1 0 0 1 0 1.414l-10 10a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L7 14.586l9.293-9.293a1 1 0 0 1 1.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                {product.status && noStock && (
                  <p className="mb-5">
                    <ProductCounter
                      handleOpen={handleOpen}
                      stock={stock}
                      product={{
                        productId: product._id,
                        color: selectedColor,
                        colorHex: selectedColorHex,
                        size: selectedSize,
                        price: productPrice,
                      }}
                    ></ProductCounter>
                  </p>
                )}

                <div className="flex gap-5 text-base text-greyLetter">
                  <div className="cursor-pointer transition duration-500 hover:text-brown">
                    {" "}
                    <div className="inline mr-2">
                      <FavoriteBorderIcon
                        fontSize={"small"}
                      ></FavoriteBorderIcon>
                    </div>
                    Agregar a favoritos
                  </div>
                  <div className="cursor-pointer transition duration-500 hover:text-brown">
                    <div className="inline mr-2">
                      <CompareArrowsIcon fontSize={"small"}></CompareArrowsIcon>{" "}
                    </div>
                    Agregar para comparar
                  </div>
                </div>
              </div>
              <p className="text-sm">
                Categoria: <span className="text-brown">Mascotas</span>{" "}
              </p>
            </div>
          </Grid>
        </Grid>
      )}
    </div>
  );
};

export default ProductDetails;
