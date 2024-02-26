import React from "react";

import Img from "../../../../public/assets/imgs/pexels-fauxels-3183150.jpg";
const MoreInfo = () => {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-12 lg:gap-4 ">
      <div className="h-full overflow-hidden">
        <img
          src={Img}
          className="w-full h-max object-cover rounded-lg  transition duration-500 cursor-pointer"
        ></img>
        <h3 className="text-4xl ml-4 font-sans mt-2">Por qué elegirnos</h3>
      </div>
      <div className="h-fit overflow-hidden">
        <img
          src={Img}
          className="w-full h-full object-cover rounded-lg cursor-pointer"
        ></img>
        <h3 className="text-4xl ml-4 font-sans mt-2">Nuesta filosofía</h3>
      </div>
    </div>
  );
};

export default MoreInfo;
