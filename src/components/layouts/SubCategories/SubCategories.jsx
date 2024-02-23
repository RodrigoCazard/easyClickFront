import React from "react";
import Img1 from "../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import ImgSubCategories from "./ImgSubCategories";
const SubCategories = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 grid-rows-5 gap-3 ">
      <div className="...">
        <ImgSubCategories img={Img1} title={"Exhibidores"} />
      </div>
      <div className="...">
        {" "}
        <ImgSubCategories img={Img1} title={"Cajones"} />
      </div>
      <div className="row-span-3">
        {" "}
        <ImgSubCategories img={Img1} title={"Mesas"} />
      </div>
      <div className="row-span-3">
        {" "}
        <ImgSubCategories img={Img1} title={"Sillas"} />
      </div>
      <div className="col-span-2 row-span-2 row-start-2">
        {" "}
        <ImgSubCategories img={Img1} title={"Percheros"} />
      </div>
    </div>
  );
};

export default SubCategories;
