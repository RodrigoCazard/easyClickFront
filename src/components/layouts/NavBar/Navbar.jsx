import React from "react";
import ImgNavBar from "./ImgNavBar";
import SearchWidgetNavBar from "./SearchWidgetNavBar";
import CartWidgetNavBar from "./CartWidgetNavBar";

import CategorysNavWidget from "./CategorysNavWidget";

import ProfileButtonNavBar from "./ProfileButtonNavBar";

import { SiderBar } from "../SiderBar/SideBar";
const Navbar = () => {
  return (
    <div className="absolute z-50 bg-gradient-to-b from-black   to-transparent text-white w-screen  ">
      {" "}
      <div className="py-6 sm:px-12 px-6 flex items-center  justify-between ">
        <div className="lg:hidden">
          <SiderBar></SiderBar>
        </div>
        <div className=" sm:block w-max">
          <ImgNavBar />
        </div>
        <div className="w-full lg:block hidden">
          <SearchWidgetNavBar />
        </div>
        <div className=" lg:block hidden">
          <ProfileButtonNavBar />
        </div>

        <CartWidgetNavBar />
      </div>
      <div className=" lg:block hidden">
        <CategorysNavWidget />
      </div>
    </div>
  );
};

export default Navbar;
