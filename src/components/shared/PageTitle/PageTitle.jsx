import React from "react";

import EastOutlinedIcon from "@mui/icons-material/EastOutlined";
import { useNavigate } from "react-router-dom";

const PageTitle = ({ title }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="mb-10 px-10 lg:px-28 lg:mb-0 w-full">
      {" "}
      <div
        onClick={handleGoBack}
        className="text-base mt-14 font-baskervilleItalic flex items-center mb-8 lg:mb-0 cursor-pointer hover:-translate-x-2 transition "
      >
        <EastOutlinedIcon
          style={{
            rotate: "180deg",
            color: "gray",
            marginRight: "10px",
          }}
        />
        <p className={`mt-1 `}>Volver</p>
      </div>
      <div className="h-fit lg:h-[300px] flex items-center justify-between w-100 ">
        <div className="lg:text-7xl text-4xl relative z-20 font-baskervilleRegular capitalize ">
          <h2 className={`mb-0 sm:mb-12 lg:mb-0 `}>{title}</h2>
        </div>
      </div>
      <hr className="mb-6 hidden sm:block w-100" />
    </div>
  );
};

export default PageTitle;
