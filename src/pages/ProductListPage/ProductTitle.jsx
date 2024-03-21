import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "./swiper-custom.css"; // Importa tu archivo CSS personalizado

export const ProductTitle = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);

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

  useEffect(() => {
    handleSlideChange();
  }, [swiperInstance]);
  return (
    <div>
      <div className="h-[300px] flex items-center justify-between relative overflow-hidden">
        <h2 className="text-8xl relative z-20">Productos</h2>
        <Swiper
          slidesPerView={4.4}
          spaceBetween={5}
          freeMode={true}
          modules={[FreeMode, Pagination, Navigation]}
          className="mySwiper w-[50%] ml-auto mr-0 relative z-20"
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          onSwiper={handleSwiper}
          onSlideChange={handleSlideChange}
        >
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>{" "}
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>{" "}
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>{" "}
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-auto w-auto">
              <img
                src="https://source.unsplash.com/random"
                className="w-[180px] h-[180px] object-cover rounded-lg"
                alt="Product"
              />
              <p>lorem</p>
            </div>
          </SwiperSlide>
          <div className="swiper-button-prev absolute left-0 bg-black text-white -translate-y-2 z-50 gradient-to-r w-10">
            <KeyboardArrowLeftIcon />
            <div className="bg-gradient-to-l from-transparent to-white absolute  -top-20 h-[100vh] w-full">
              {" "}
            </div>
          </div>
          <div className="swiper-button-next absolute right-0 bg-black text-white -translate-y-2 z-50 gradient-to-r w-10">
            <KeyboardArrowRightIcon />
            <div className="bg-gradient-to-r from-transparent to-white absolute  -top-20 h-[100vh] w-full">
              {" "}
            </div>
          </div>
        </Swiper>
      </div>
      <hr className="mb-6" />
    </div>
  );
};
