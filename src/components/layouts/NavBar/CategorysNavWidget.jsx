import React from "react";

const categories = ["hogar", "mascotas", "Exhibidores", "Ventas por mayor"];

const CategorysNavWidget = () => {
  return (
    <div className="left-0 w-full mt-1">
      <div className="mx-4">
        <ul className="  px-12   flex justify-start gap-12 ">
          {categories.map((category, index) => (
            <li key={index} className="group">
              <div className="uppercase list-none py-1 hover:-translate-y-1 transition  font-semibold cursor-pointer relative text-base w-fit block ">
                {category}
                <div className="  h-[2px] block  group-hover:scale-x-100  group-hover:translate-y-1 bg-white scale-x-0 transform-scale-0  transition  duration-300  origin-center"></div>
              </div>
            </li>
          ))}
          <li className="uppercase list-none py-1 font-semibold text-base   ml-auto cursor-pointer hover:scale-105 transition">
            {" "}
            Contacto{" "}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CategorysNavWidget;
