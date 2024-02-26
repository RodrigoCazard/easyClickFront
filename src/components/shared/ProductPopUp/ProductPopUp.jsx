import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Img from "../../../../public/assets/imgs/202003051045175e61026d7ffa1.jpg";

const ProductModal = ({ open, handleClose }) => {
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      maxWidth="sm"
      fullWidth
      className="relative "
    >
      <CloseIcon
        className="ml-auto m-4 p-1 cursor-pointer bg-black/[0.1] rounded-full"
        fontSize="large"
        onClick={handleClose}
      />

      <DialogTitle className="text-lg leading-6 font-medium text-gray-900 flex justify-between items-center">
        <span>Cleaning tray</span>
        <span className="flex items-center">
          {/* Here you can replace with a dynamic star component */}
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9.049 3L12 8.12l5.451.794-3.94 3.843.93 5.42-4.86-2.556-4.861 2.556.93-5.42-3.94-3.843L7 8.119 9.049 3z" />
            </svg>
          ))}
        </span>
      </DialogTitle>
      <DialogContent dividers className="space-y-4">
        <Carousel
          showArrows={true}
          showThumbs={false}
          dynamicHeight={true}
          className="mb-4"
        >
          {/* Render your carousel images here */}
          <div>
            <img src={Img} alt="Product" />
          </div>
          <div>
            <img src={Img} alt="Product" />
          </div>
          {/* Add more <div> tags for additional images */}
        </Carousel>
        <div className="text-sm text-gray-500 mb-4">
          {/* Product description here */}
          Lorem ipsum dolor sit amet, consectetur adipiscing elit...
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-medium text-gray-900">$49.96</div>
          <div className="text-xs font-semibold text-gray-500">
            SKU: HN-05301
          </div>
        </div>
        <div className="flex items-center mb-4">
          <div className="text-sm font-medium text-gray-900 mr-2">Color:</div>
          <div className="flex">
            {/* Color options */}
            <div className="w-6 h-6 bg-black rounded-full border border-gray-300 mr-2"></div>
            <div className="w-6 h-6 bg-gray-500 rounded-full border border-gray-300 mr-2"></div>
            <div className="w-6 h-6 bg-brown-500 rounded-full border border-gray-300"></div>
          </div>
        </div>
        <div className="flex items-center mb-4">
          <div className="text-sm font-medium text-gray-900 mr-2">
            Quantity:
          </div>
          <div className="flex items-center border rounded-md border-gray-300">
            <button className="p-2 text-gray-600 hover:bg-gray-100">-</button>
            <div className="p-2 border-x border-gray-300">1</div>
            <button className="p-2 text-gray-600 hover:bg-gray-100">+</button>
          </div>
        </div>
        <button
          className="bg-blue-600 text-white active:bg-blue-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 w-full"
          type="button"
        >
          Add to cart
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
