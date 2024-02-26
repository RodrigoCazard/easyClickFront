import React from "react";
import { Link } from "react-router-dom";

const categories = ["Hogar", "Mascotas", "Exhibidores", "Ventas por mayor"];

const CategorysNavWidget = () => {
  return (
    <div className="left-0 w-full mt-1">
      <div className="mx-4">
        <ul className="  px-6   flex justify-start gap-12 ">
          {categories.map((category, index) => (
            <li key={index} className="group">
              <Link to={"/productos"}>
                <p className=" text-nowrap list-none py-1 hover:-translate-y-1 transition cursor-pointer relative w-fit  block text-md font-octarineBold">
                  {category}
                  <div className="  h-[2px] block  group-hover:scale-x-100  group-hover:translate-y-1 bg-white scale-x-0 transform-scale-0  transition  duration-300  origin-center "></div>
                </p>
              </Link>
            </li>
          ))}
          {/* <li className=" group list-none py-1 ml-auto hover:-translate-y-1 transition cursor-pointer relative w-fit  block text-lg font-octarineBold">
            Contacto{" "}
            <div className="  h-[2px] block  group-hover:scale-x-100  groupcontact-hover:translate-y-1 bg-white scale-x-0 transform-scale-0  transition  duration-300  origin-center"></div>
          </li> */}
        </ul>
      </div>
    </div>
  );
};

export default CategorysNavWidget;
