import React from "react";

const CategoryCard = ({ img, title }) => {
  return (
    <div className="w-full h-auto cursor-pointer z-20 relative group overflow-hidden rounded-lg my-12">
      <div className="overflow-hidden rounded-lg">
        <img
          src={img}
          alt={title}
          className="rounded-lg transition-transform duration-500 transform group-hover:scale-110"
        />
      </div>
      <h3 className="absolute text-xl rounded-tl-lg bottom-0 right-0 p-5 bg-white bg-opacity-75 backdrop-blur-md font-octarineBold">
        {title}
      </h3>
    </div>
  );
};

export default CategoryCard;
