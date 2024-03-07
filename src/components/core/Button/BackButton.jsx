import React from "react";
import { useNavigate } from "react-router-dom";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
const BackButton = ({ where = "top-right" }) => {
      const navigate = useNavigate();

      const handleBack = () => {
            navigate(-1);
      };

      return (
            <div
                  onClick={handleBack}
                  className="text-sm absolute lg:top-14 lg:left-14  top-6 left-6  text-white bg-black/[0.5] hover:bg-black cursor-pointer  rounded-full p-3"
            >
                  <button className="">
                        <ArrowBackOutlinedIcon />
                  </button>
            </div>
      );
};

export default BackButton;
