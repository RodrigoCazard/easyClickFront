import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

import { Link, useNavigate } from "react-router-dom";

import EastOutlinedIcon from "@mui/icons-material/EastOutlined";

import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "./swiper-custom.css"; // Importa tu archivo CSS personalizado
import { getOne } from "../../utilities/Categories/Categories";
import { Grid } from "@mui/material";

export const ProductTitle = ({ category, parentName, subCategories }) => {
  let variant = false;

  if (category === "kids") {
    variant = true;
  }

  let categories = subCategories.payload;
  const navigate = useNavigate();
  const [swiperInstance, setSwiperInstance] = useState(null);

  // Función para manejar el botón de volver
  const handleGoBack = () => {
    navigate(-1);
  };

  // Función para manejar el Swiper
  const handleSwiper = (swiper) => {
    setSwiperInstance(swiper);
  };

  const handleSlideChange = () => {
    if (swiperInstance) {
      const prevButton = document.querySelector(".swiper-button-prev");
      const nextButton = document.querySelector(".swiper-button-next");
      if (swiperInstance.isBeginning) {
        prevButton.style.visibility = "hidden";
        nextButton.style.visibility = "visible";
      } else {
        if (swiperInstance.isEnd) {
          prevButton.style.visibility = "visible";
          nextButton.style.visibility = "hidden";
        } else {
          nextButton.style.visibility = "visible";
          prevButton.style.visibility = "visible";
        }
      }
    }
  };

  useEffect(() => {
    handleSlideChange();
    const updateSwiperConfig = () => {
      const slidesPerView = window.innerWidth < 768 ? 2.4 : 3.4;
      if (swiperInstance && swiperInstance.params) {
        swiperInstance.params.slidesPerView = slidesPerView;
        swiperInstance.update();
      }
    };

    updateSwiperConfig(); // Llama a la función al cargar el componente

    // Agrega el listener para actualizar la configuración del Swiper al cambiar el tamaño de la ventana
    window.addEventListener("resize", updateSwiperConfig);

    // Limpia el listener al desmontar el componente para evitar memory leaks
    return () => {
      window.removeEventListener("resize", updateSwiperConfig);
    };
  }, [swiperInstance]); // Ejecuta el efecto cada vez que cambia swiperInstance

  return (
    <div className="mb-10 lg:mb-0">
      <div
        onClick={handleGoBack}
        className="text-base mt-14 font-baskervilleItalic flex items-center mb-8 lg:mb-0 cursor-pointer hover:-translate-x-2 transition "
      >
        <EastOutlinedIcon
          style={{
            rotate: "180deg",
            color: "gray",
            marginRight: "10px",
          }}
        />
        <p className={`mt-1  ${variant && "font-bubbleGum"}`}>Volver</p>
      </div>

      <Grid
        container
        className="h-[300px] flex items-center justify-between   "
      >
        <Grid
          item
          xs={4}
          className="lg:text-7xl text-5xl relative z-20 font-baskervilleRegular capitalize "
        >
          <h2 className={`mb-12 lg:mb-0 ${variant && "font-bubbleGum"}`}>
            {" "}
            {category || "Productos"}
          </h2>
        </Grid>
        <Grid item lg={5.5} md={7} xs={12}>
          <Swiper
            slidesPerView={3.4}
            spaceBetween={12}
            freeMode={true}
            modules={[FreeMode, Pagination, Navigation]}
            className="mySwiper   mr-0 relative z-20 flex"
            navigation={{
              prevEl: ".swiper-button-prev",
              nextEl: ".swiper-button-next",
            }}
            onSwiper={handleSwiper}
            onSlideChange={handleSlideChange}
          >
            {categories?.map((category) => (
              <SwiperSlide key={category._id}>
                <Link
                  to={`/productos/${category.name.toLowerCase()}/${
                    category._id
                  }`}
                  className="w-[180px] h-[180px]  cursor-pointer"
                >
                  <img
                    src={category.image}
                    className="w-[180px] h-[180px] object-cover rounded-lg"
                    alt="Product"
                    data-id={category._id}
                  />
                  <p className="text-base md:text-xl mt-1">{category.name}</p>
                </Link>
              </SwiperSlide>
            ))}

            <div className="swiper-button-prev ">
              <div className="bg-gradient-to-l from-transparent to-white absolute -left-3 h-[100vh] w-[35px]">
                {" "}
              </div>

              <div className=" absolute -left-2 bg-black text-white -translate-y-2 z-50 gradient-to-r w-10">
                <KeyboardArrowLeftIcon />
              </div>
            </div>
            <div className="swiper-button-next ">
              <div className="bg-gradient-to-r from-transparent to-white absolute -right-3 h-[100vh] w-[35px]">
                {" "}
              </div>

              <div className=" absolute -right-2 bg-black text-white -translate-y-2 z-50 gradient-to-r w-10">
                <KeyboardArrowRightIcon />
              </div>
            </div>
          </Swiper>
        </Grid>
      </Grid>
      <hr className="mb-6" />
    </div>
  );
};
