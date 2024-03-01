import React from "react";
import Img1 from "../../../../public/assets/imgs/SubCategories/furniture-modern-01-a-600x600.jpg.webp";
import Img2 from "../../../../public/assets/imgs/SubCategories/furniture-modern-02-a-600x600.jpg.webp";
import Img3 from "../../../../public/assets/imgs/SubCategories/furniture-modern-04-b-600x300.jpg.webp";
import Img4 from "../../../../public/assets/imgs/SubCategories/furniture-modern-05-a-600x600.jpg.webp";
import BasicButton from "../../core/Button/BasicButton";
const SubCategories = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 grid-rows-4 gap-3 my-32 ">
      <div className="object-cover relative overflow-hidden cursor-pointer group">
        <img src={Img1} className="object-cover w-full h-full " />
        <p className="top-0 absolute p-5">Subcategoria 1</p>
        <div className="pl-10 group-hover:translate-x-3 -translate-x-44 -translate-y-20 transition duration-500">
          {" "}
          <BasicButton title={"Explorar"}></BasicButton>
        </div>
      </div>
      <div className="object-cover relative overflow-hidden cursor-pointer group">
        <img src={Img2} className="object-cover w-full h-full " />
        <p className="top-0 absolute p-5">Subcategoria 2</p>
        <div className="pl-10 group-hover:translate-x-3 -translate-x-44 -translate-y-20 transition duration-500">
          {" "}
          <BasicButton title={"Explorar"}></BasicButton>
        </div>
      </div>
      <div className="md:row-span-2 md:col-span-2  relative overflow-hidden cursor-pointer group">
        {" "}
        <img src={Img4} className="w-full h-full object-cover " />
        <p className="top-0 absolute p-5">Subcategoria 3</p>
        <div className="pl-10 group-hover:-translate-x-48 transition duration-500 -right-36 bottom-10  absolute">
          {" "}
          <BasicButton title={"Explorar"}></BasicButton>
        </div>
      </div>

      <div className="md:col-span-2  md:row-start-2  relative overflow-hidden cursor-pointer group ">
        {" "}
        <img src={Img3} className="w-full h-full object-cover" />
        <p className="top-0  absolute p-5">Subcategoria 4</p>
        <div className="pl-10 group-hover:-translate-y-20 transition duration-500">
          {" "}
          <BasicButton title={"Explorar"}></BasicButton>
        </div>
      </div>
    </div>
  );
};

export default SubCategories;
