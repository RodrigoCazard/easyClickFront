import React from "react";

const CategoryCard = ({ img, title }) => {
  return (
    <div className=" w-96 h-auto cursor-pointer z-20 relative group ">
      <img
        src={img}
        alt={title}
        className=" rounded-lg group-hover:blur-sm transition duration-500 "
      />
      <h3 className="absolute text-xl font-bold group-hover:hidden  transition duration-500  bottom-0 right-0 p-5">
        {title}
      </h3>
    </div>
  );
};

export default CategoryCard;
