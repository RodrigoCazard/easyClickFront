import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

import { Link, useNavigate, useParams } from "react-router-dom";

import EastOutlinedIcon from "@mui/icons-material/EastOutlined";

import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "./swiper-custom.css"; // Importa tu archivo CSS personalizado
import { getOne } from "../../utilities/Categories/Categories";

export const ProductTitle = ({ category, parentName, subCategories }) => {
  let categories = subCategories.payload;

  const navigate = useNavigate();

  const [swiperInstance, setSwiperInstance] = useState(null);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleSwiper = (swiper) => {
    setSwiperInstance(swiper);
  };

  const handleSlideChange = () => {
    if (swiperInstance) {
      const prevButton = document.querySelector(".swiper-button-prev");
      const nextButton = document.querySelector(".swiper-button-next");
      if (swiperInstance.isBeginning) {
        prevButton.style.visibility = "hidden";
      } else {
        prevButton.style.visibility = "visible";
      }
      if (swiperInstance.isEnd) {
        nextButton.style.visibility = "hidden";
      } else {
        nextButton.style.visibility = "visible";
      }
    }
  };

  const { subCategory } = useParams("subCategory");

  useEffect(() => {
    handleSlideChange();
    getOne(subCategory).then((res) => console.log(res));
  }, [swiperInstance]);

  return (
    <div className="">
      <div
        onClick={handleGoBack}
        className="text-base mt-14 font-baskervilleItalic flex items-center cursor-pointer hover:-translate-x-2 transition "
      >
        <EastOutlinedIcon
          style={{
            rotate: "180deg",
            color: "gray",
            marginRight: "10px",
          }}
        />
        <p className="mt-1 ">Volver</p>
      </div>

      <div className="h-[300px] flex items-center justify-between  overflow-hidden ">
        <h2 className="text-7xl relative z-20 font-baskervilleRegular capitalize">
          {category || "Productos"}
        </h2>
        <Swiper
          slidesPerView={4.4}
          spaceBetween={8}
          freeMode={true}
          modules={[FreeMode, Pagination, Navigation]}
          className="mySwiper w-[50%] ml-auto mr-0 relative z-20 flex"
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
                to={`/productos/${category.name.toLowerCase()}/${category._id}`}
                className="h-auto w-auto cursor-pointer"
              >
                <img
                  src={category.image}
                  className="w-[180px] h-[180px] object-cover rounded-lg"
                  alt="Product"
                  data-id={category._id}
                />
                <p>{category.name}</p>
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
      </div>
      <hr className="mb-6" />
    </div>
  );
};
