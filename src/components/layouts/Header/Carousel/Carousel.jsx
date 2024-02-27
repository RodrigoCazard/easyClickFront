import React from "react";
import Slider from "react-slick";
import ArrowCircleDownIcon from "@mui/icons-material/ArrowCircleDown";
import HeroOverlay from "../HeroOverlay/HeroOverlay.jsx";

import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";

import NavigateBeforeOutlinedIcon from "@mui/icons-material/NavigateBeforeOutlined";
import NavigateNextOutlinedIcon from "@mui/icons-material/NavigateNextOutlined";

import img1 from "./../../../../../public/assets/imgs/Carousel/mamut-ymago-4-scaled.jpg";
import img2 from "../../../../../public/assets/imgs/Carousel/mamut-ymago-5-scaled.jpg";

export default function Carousel() {
  var settings = {
    dots: false,
    arrows: true,
    prevArrow: (
      <NavigateBeforeOutlinedIcon
        sx={{
          fontSize: "40px",
          position: "absolute",
          top: "50%",
          left: "3rem",
          transform: "translateY(-50%)",
          color: "grey",
          zIndex: 100,
          "&:hover": {
            color: "black",
          },
        }}
      />
    ),

    nextArrow: (
      <NavigateNextOutlinedIcon
        sx={{
          fontSize: "40px",
          position: "absolute",
          top: "50%",
          right: "3rem",
          transform: "translateY(-50%)",
          color: "grey",
          zIndex: 100,
          "&:hover": {
            color: "black",
          },
        }}
      />
    ),
    autoplay: true,
    autoplaySpeed: 3500,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="relative">
      <Slider {...settings} className="-z-100">
        <img
          className="object-cover h-lvh min-h-[600px]"
          src={img1}
          alt="First slide"
        />
        <img
          className="object-cover h-lvh min-h-[600px]"
          src={img2}
          alt="Second slide"
        />
      </Slider>
      <div
        className="absolute bottom-9 left-1/2 transform -translate-x-1/2"
        style={{
          backgroundColor: "white",
          borderRadius: "50%",
          boxShadow: "0px 0px 8px 0px rgba(0,0,0,0.75)",
          width: "38px",
          height: "38px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ArrowDownwardOutlinedIcon
          sx={{
            fontSize: "20px",
          }}
          className="text-black"
        />
      </div>
      <HeroOverlay />
    </div>
  );
}
