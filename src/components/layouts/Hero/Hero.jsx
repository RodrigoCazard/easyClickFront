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
      <div className="relative after:absolute after:bg-brown/[0.2] after:w-full after:h-full after:z-10 after:top-0 after:left-0">
        <CarouselHero />

        <BottomHero />
      </div>
    </>
  );
};

export default Hero;
