import React, { useEffect } from "react";
import ImgNavBar from "./ImgNavBar";
import SearchWidgetNavBar from "./SearchWidgetNavBar";
import CartWidgetNavBar from "./CartWidgetNavBar";

import CategorysNavWidget from "./CategorysNavWidget";

import ProfileButtonNavBar from "./ProfileButtonNavBar";

import { SiderBar } from "../SiderBar/SideBar";
import { useState } from "react";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 1;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={` fixed z-50 w-full transition-transform  ${
        scrolled
          ? "bg-white  text-black shadow-md "
          : "bg-gradient-to-b from-black to-transparent   text-white "
      }`}
    >
      {" "}
      <div
        className={` ${
          scrolled ? "py-1 " : "py-6"
        } sm:px-12 px-6 flex items-center  justify-between transition-all duration-500`}
      >
        <div className=" sm:block w-max">
          <ImgNavBar />
        </div>
        <div>
          <SiderBar></SiderBar>
        </div>
        {scrolled && (
          <>
            {" "}
            <div className="w-full lg:block hidden">
              <SearchWidgetNavBar />
            </div>
            <div className=" lg:block hidden">
              <ProfileButtonNavBar scrolled={scrolled} />
            </div>
          </>
        )}
        {scrolled && <CartWidgetNavBar />}
      </div>
      {scrolled && (
        <div className=" lg:block hidden">
          <CategorysNavWidget />
        </div>
      )}
    </div>
  );
};

export default Navbar;
