import React from "react";
import Img1 from "../../../assets/mamut-ymago-2-scaled.jpg";
import Img2 from "../../../assets/mamut-ymago-5-scaled-test rectangulo.jpg";
import Img3 from "../../../assets/mamut-ymago-5-scaled.jpg";
import CategoryCard from "../../shared/Card/CategoryCard";

const BottomHero = () => {
  return (
    <div className="flex justify-center gap-24 my-20 flex-wrap ">
      <CategoryCard title={"Hogar"} img={Img1}></CategoryCard>
      <CategoryCard title={"Mascotas"} img={Img1}></CategoryCard>
      <CategoryCard title={"Exhibidores"} img={Img1}></CategoryCard>
    </div>
  );
};

export default BottomHero;
