import React from "react";
import BasicButton from "../../../core/Button/BasicButton";
import AOS from "aos";
import "aos/dist/aos.css";
const HeroOverlay = () => {
  return (
    <div className="absolute inset-0 flex justify-start  items-center 2xl:px-40 xl:px-40 lg:px-32 md:px-24 sm:px-12 px-4">
      <div>
        <p data-aos="fade-up" data-aos-delay="200">
          Productos para tu
        </p>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-black text-[10vw] 2xl:text-[3vw] xl:text-[4vw] lg:text-[5vw] md:text-[5vw] sm:text-[5vw] font-bold "
        >
          hogar, mascotas y más.
        </p>

        <p
          data-aos="fade-zoom-in"
          data-aos-delay="1000"
          className="text-black/50 mb-6"
        >
          Apoyando el cuidado del medio ambiente, <br />
          ofrecemos las alternativas más sencillas y económicas <br /> para tu
          hogar, tus mascotas y más.
        </p>
        <div data-aos="fade-zoom-in" data-aos-delay="1000">
          <BasicButton title={"Ver productos"}></BasicButton>
        </div>
      </div>
    </div>
  );
};

export default HeroOverlay;
