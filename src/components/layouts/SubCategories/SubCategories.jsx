import React from "react";
import Img1 from "../../../../public/assets/imgs/SubCategories/furniture-modern-01-a-600x600.jpg.webp";
import Img2 from "../../../../public/assets/imgs/SubCategories/furniture-modern-02-a-600x600.jpg.webp";
import Img3 from "../../../../public/assets/imgs/SubCategories/furniture-modern-04-b-600x300.jpg.webp";
import Img4 from "../../../../public/assets/imgs/SubCategories/furniture-modern-05-a-600x600.jpg.webp";
const SubCategories = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 grid-rows-6 gap-3 ">
      <div className="object-cover">
        <img src={Img1} className="object-cover w-full h-full " />
      </div>
      <div className="object-cover">
        <img src={Img2} className="object-cover w-full h-full " />
        <p></p>
      </div>
      <div className="lg:row-span-2 col-span-2 ">
        {" "}
        <img src={Img4} className="w-full h-full object-cover" />
      </div>

      <div className="lg:col-span-2  lg:row-start-2 ">
        {" "}
        <img src={Img3} className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default SubCategories;
