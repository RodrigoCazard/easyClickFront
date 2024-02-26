import React, { useEffect } from "react";
import ImgNavBar from "./ImgNavBar";
import SearchWidgetNavBar from "./SearchWidgetNavBar";
import CartWidgetNavBar from "./CartWidgetNavBar";

import CategorysNavWidget from "./CategorysNavWidget";

import ProfileButtonNavBar from "./ProfileButtonNavBar";

import { SiderBar } from "../SiderBar/SideBar";
import { useState } from "react";
const Navbar = ({ variant }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 900;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`${
        !variant
          ? `fixed ${
              scrolled
                ? "bg-white text-black  shadow-md"
                : "bg-gradient-to-b from-black to-transparent text-white "
            } `
          : "block "
      } z-50 w-full transition-transform  `}
    >
      {" "}
      <div
        className={` ${
          scrolled ? "py-3 " : "py-6"
        } sm:px-12 px-6 flex items-center  justify-between transition-all duration-500`}
      >
        <div className=" block xl:hidden w-max">
          <SiderBar></SiderBar>
        </div>

        <div className=" xl:block w-max">
          <ImgNavBar />
        </div>

        <div className=" xl:block w-max mr-auto hidden">
          <CategorysNavWidget />
        </div>
        <div className="mr-8 xl:block hidden">
          <SearchWidgetNavBar></SearchWidgetNavBar>
        </div>
        <div className=" xl:block hidden">
          <ProfileButtonNavBar scrolled={scrolled} />
        </div>
        <div>
          <CartWidgetNavBar />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
