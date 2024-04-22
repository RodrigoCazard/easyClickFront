import React from "react";
import Slider from "react-slick";
import NavigateBeforeOutlinedIcon from "@mui/icons-material/NavigateBeforeOutlined";
import NavigateNextOutlinedIcon from "@mui/icons-material/NavigateNextOutlined";
import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";
import HeroOverlay from "../HeroOverlay/HeroOverlay.jsx";
import img1 from "../../../../../public/assets/imgs/Carousel/mamut-ymago-4-scaled.jpg";
import img2 from "../../../../../public/assets/imgs/Carousel/mamut-ymago-5-scaled.jpg";

export default function Carousel() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.scrollY + window.innerHeight,
      behavior: "smooth",
    });
  };

  var settings = {
    dots: false,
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
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 900,
        settings: {
          arrows: false,
        },
      },
    ],
  };

  return (
    <>
      <Slider {...settings} className="-z-50">
        <img
          className="object-cover h-lvh min-h-[600px] "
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
        onClick={scrollToContent}
        className=" cursor-pointer z-20 absolute bottom-9 left-1/2 transform -translate-x-1/2  animate-bounce"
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
    </>
  );
}
