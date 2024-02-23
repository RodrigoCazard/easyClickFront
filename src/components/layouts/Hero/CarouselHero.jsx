import React from "react";

import Slider from "react-slick";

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
    <Slider {...settings} className="-z-10  ">
      <img
        className="object-cover h-lvh min-h-[600px]"
        src="https://wallpaperxyz.com/wp-content/uploads/Gif-Animated-Wallpaper-Background-Full-HD-Free-Download-for-PC-Macbook-261121-Wallpaperxyz.com-41.gif"
      />

      <img
        className="object-cover h-lvh min-h-[600px]"
        src="https://wallpapercave.com/wp/wp2763910.gif"
      />
    </Slider>
  );
}
