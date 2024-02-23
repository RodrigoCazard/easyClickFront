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

      <div className="relative after:absolute  after:w-full after:h-full after:z-[-100] after:top-0 after:left-0 after:bg-gradient-to-b from-brown to-white "
      >

        <CarouselHero />
        <BottomHero />
      </div>
    </>
  );
};

export default Hero;
