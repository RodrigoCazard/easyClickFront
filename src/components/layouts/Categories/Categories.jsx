import React from "react";
import { Grid } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

import Category1Img from "../../../../public/assets/imgs/Categories/home-shop-classic-01.png";
import Category2Img from "../../../../public/assets/imgs/Categories/home-shop-classic-02.png";
import Category3Img from "../../../../public/assets/imgs/Categories/home-shop-classic-03.png";
import Category4Img from "../../../../public/assets/imgs/Categories/home-shop-classic-03.png";
import Category5Img from "../../../../public/assets/imgs/Categories/home-shop-classic-03.png";

const Categories = () => {
  const categories = [
    {
      id: 1,
      imgSrc: Category1Img,
      title: "Hogar",
      description: "Lorem ipsum",
      link: "/productos/hogar",
    },
    {
      id: 2,
      imgSrc: Category2Img,
      title: "Oficina",
      description: "Lorem ipsum",
      link: "/productos/oficina",
    },
    {
      id: 3,
      imgSrc: Category3Img,
      title: "Kids",
      description: "Lorem ipsum",
      link: "/productos/kids",
    },
    {
      id: 4,
      imgSrc: Category4Img,
      title: "Exhibidores",
      description: "Lorem ipsum",
      link: "/productos/exhibidores",
    },
    {
      id: 5,
      imgSrc: Category5Img,
      title: "Mascotas",
      description: "Lorem ipsum",
      link: "/productos/mascotas",
    },
  ];

  return (
    <Grid container spacing={8} className="justify-center ">
      {categories.map((category) => (
        <Grid
          key={category.id}
          item
          lg={2.4}
          md={4}
          sm={6}
          xs={12}
          className="flex"
          data-aos="zoom-in"
          data-aos-delay={`${category.id * 200}`}
        >
          <div className="relative group w-full px-12 md:px-10 lg:px-0">
            <div>
              <img
                src={category.imgSrc}
                className="cursor-pointer  object-contain w-full group-hover:scale-90  group-hover:opacity-50 transition duration-500"
              />
              <div className="text-sm absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                <Link to={category.link}>
                  <div className="bg-black rounded-full p-4 group-hover:scale-125 transition duration-500 cursor-pointer">
                    <ArrowForwardIcon sx={{ fontSize: 24, color: "white" }} />
                  </div>
                </Link>
              </div>
            </div>
            <Link to={category.link}>
              <h2 className="absolute group-hover:text-brown cursor-pointer mt-1 ml-2 text-3xl text-center">
                {category.title}
              </h2>
            </Link>
          </div>
        </Grid>
      ))}
    </Grid>
  );
};

export default Categories;
