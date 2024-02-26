import React from "react";
import Slider from "react-slick";
import ArrowCircleDownIcon from "@mui/icons-material/ArrowCircleDown";
import HeroOverlay from "./HeroOverlay";

export default function CarouselHero() {
  var settings = {
    dots: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 7000,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="relative">
      <Slider {...settings} className="-z-10">
        <img
          className="object-cover h-lvh min-h-[600px]"
          src="https://wallpaperxyz.com/wp-content/uploads/Gif-Animated-Wallpaper-Background-Full-HD-Free-Download-for-PC-Macbook-261121-Wallpaperxyz.com-41.gif"
          alt="First slide"
        />
        <img
          className="object-cover h-lvh min-h-[600px]"
          src="https://wallpapercave.com/wp/wp2763910.gif"
          alt="Second slide"
        />
      </Slider>
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2">
        <ArrowCircleDownIcon
          sx={{ fontSize: "70px" }}
          className="text-brown animate-bounce"
        />
      </div>
      <HeroOverlay></HeroOverlay>>
    </div>
  );
}
