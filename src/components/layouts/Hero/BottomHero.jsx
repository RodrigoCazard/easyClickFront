import React from "react";
import Img1 from "../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import Img2 from "../../../../public/assets/imgs/mamut-ymago-5-scaled-test rectangulo.jpg";
import Img3 from "../../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import CategoryCard from "../../shared/Card/CategoryCard";

const BottomHero = () => {
  return (
    <div className="h-[300px]  container mx-auto grid grid-cols-1 md:grid-cols-3 py-12 px-5 gap-8 lg:gap-20  place-items-center place-content-center ">
      <CategoryCard title={"Hogar"} img={Img1}></CategoryCard>
      <CategoryCard title={"Mascotas"} img={Img2}></CategoryCard>
      <CategoryCard title={"Exhibidores"} img={Img3}></CategoryCard>
    </div>
  );
};

export default BottomHero;
