import React from "react";
import CarouselHero from "./CarouselHero";
import HeroOverlay from "./HeroOverlay";

import BottomHero from "./BottomHero";
const Hero = () => {
  return (
    <>
      <div>
        <HeroOverlay></HeroOverlay>
      </div>
      <div className="relative ">
        <CarouselHero />

        <BottomHero />
      </div>
    </>
  );
};

export default Hero;
