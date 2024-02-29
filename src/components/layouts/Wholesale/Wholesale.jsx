import React from "react";
import Img from "../../../../public/assets/imgs/WholeSale/tributaire_homepage-banner.jpg";
import ButtonGreen from "../../core/Button/Button";
import BasicButton from "../../core/Button/BasicButton";

const Wholesale = () => {
  return (
    <div className="relative w-full lg:h-[650px] h-[450px] ">
      <div className="bg-black/[0.4] w-full h-full absolute "></div>
      <img
        src={Img}
        className="w-full h-full object-cover  "
        alt="Wholesale Background"
      ></img>

      <div className=" container mx-auto absolute inset-0 flex items-center justify-center text-center  ">
        <div>
          <h2 className="h-full 2xl:text-8xl lg:text-7xl md:text-6xl sm:text-5xl text-4xl text-brown ">
            Ventas por mayor
          </h2>
          <p className="leading-10 mt-5 lg:px-36 px-2 lg:text-2xl sm:text-xl text-lg  text-white   my-5 mb-10">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam et
            minima voluptates odio neque. Culpa alias totam veritatis sunt
            error!
          </p>
          <BasicButton variant title={"Ver más"}></BasicButton>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;
