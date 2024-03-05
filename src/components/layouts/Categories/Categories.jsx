import React, { useEffect } from "react";
import { Grid } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import AOS from "aos";
import "aos/dist/aos.css";

import Category1Img from "../../../../public/assets/imgs/Categories/home-shop-classic-01.png";
import Category2Img from "../../../../public/assets/imgs/Categories/home-shop-classic-02.png";
import Category3Img from "../../../../public/assets/imgs/Categories/home-shop-classic-03.png";
import { Link } from "react-router-dom";

const Categories = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000, offset: 0 });
  }, []);

  return (
    <Grid
      container
      columnSpacing={15}
      rowSpacing={{ xs: 8, md: "0" }}
      className="justify-center "
    >
      <Grid
        item
        md={4}
        sm={6}
        xs={12}
        className="flex"
        data-aos="zoom-in"
        data-aos-delay="0"
      >
        <div className="relative group ">
          <img
            src={Category1Img}
            className="cursor-pointer object-contain w-full group-hover:scale-90  group-hover:opacity-50 transition duration-500"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">
            <Link to={"/proximamente"}>
              <div className="bg-black rounded-full p-4 group-hover:scale-125 transition duration-500 cursor-pointer">
                <ArrowForwardIcon sx={{ fontSize: 24, color: "white" }} />
              </div>
            </Link>
          </div>
        </div>
        <div className=" -ml-6 flex-col my-auto z-10">
          <h2 className="text-3xl text-brown mb-3">Hogar</h2>
          <p className="text-nowrap">Lorem ipsum </p>
        </div>
      </Grid>
      <Grid
        item
        md={4}
        sm={6}
        xs={12}
        className="flex"
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <div className="relative group ">
          <img
            src={Category2Img}
            className="cursor-pointer object-contain w-full group-hover:scale-90  group-hover:opacity-50 transition duration-500"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">
            <Link to={"/proximamente"}>
              <div className="bg-black rounded-full p-4 group-hover:scale-125 transition duration-500 cursor-pointer">
                <ArrowForwardIcon sx={{ fontSize: 24, color: "white" }} />
              </div>
            </Link>
          </div>
        </div>
        <div className=" -ml-6 flex-col my-auto z-10">
          <h2 className="text-3xl text-brown mb-3">Hogar</h2>
          <p className="text-nowrap">Lorem ipsum </p>
        </div>
      </Grid>
      <Grid
        item
        md={4}
        sm={6}
        xs={12}
        className="flex"
        data-aos="zoom-in"
        data-aos-delay="400"
      >
        <div className="relative group ">
          <img
            src={Category3Img}
            className="cursor-pointer object-contain w-full group-hover:scale-90  group-hover:opacity-50 transition duration-500"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">
            <Link to={"/proximamente"}>
              <div className="bg-black rounded-full p-4 group-hover:scale-125 transition duration-500 cursor-pointer">
                <ArrowForwardIcon sx={{ fontSize: 24, color: "white" }} />
              </div>
            </Link>
          </div>
        </div>
        <div className=" -ml-6 flex-col my-auto z-10">
          <h2 className="text-3xl text-brown mb-3">Hogar</h2>
          <p className="text-nowrap">Lorem ipsum </p>
        </div>
      </Grid>
    </Grid>
  );
};

export default Categories;
