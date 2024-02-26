import React from "react";
import Img from "../../../../public/assets/imgs/1_XUb1jsIBLi16AU9ThaOk-g.png";
import ButtonGreen from "../../core/Button/Button";

const Wholesale = () => {
  return (
    <div className="relative w-full lg:h-[650px] h-[450px] ">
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
          <p className=" mt-5 lg:px-36 px-2 lg:text-2xl sm:text-xl text-lg  text-white   my-5 mb-10">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam et
            minima voluptates odio neque. Culpa alias totam veritatis sunt
            error!
          </p>
          <ButtonGreen title={"Ver más"}></ButtonGreen>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;
