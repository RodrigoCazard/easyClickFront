import React from "react";

const CategoryCard = ({ img, title }) => {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg cursor-pointer group">
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-110"
      />
      <div className="absolute bottom-0 right-0 left-0 p-5 bg-black bg-opacity-50 text-white">
        <h3 className="text-xl">{title}</h3>
      </div>
    </div>
  );
};

export default CategoryCard;
