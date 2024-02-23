import React from "react";

const ImgSubCategories = ({ img, title }) => {
  return (
    <div className="h-full  relative cursor-pointer group">
      <div className="overflow-hidden rounded-lg h-full">
        <img
          src={img}
          className="h-full  object-cover rounded-lg transition-transform duration-500 transform group-hover:scale-110"
          alt=""
        />
        <div className="absolute bottom-0 right-0 left-0 lg:p-5 p-1 md:p-4 sm:p-2 bg-black bg-opacity-50 text-white">
          <h3 className="text-xl">{title}</h3>
        </div>
      </div>
    </div>
  );
};

export default ImgSubCategories;
