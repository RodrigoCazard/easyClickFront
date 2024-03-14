import { Grid } from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import Img from "../../../../public/assets/imgs/Carousel/mamut-ymago-5-scaled.jpg";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

function ProductFullSlider({ variant, imgs, discount, imageIndexes }) {
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  let sliderRef1 = useRef(null);
  let sliderRef2 = useRef(null);

  useEffect(() => {
    if (sliderRef1 && imageIndexes.length > 0) {
      sliderRef1.slickGoTo(imageIndexes[0]);
    }
  }, [sliderRef1, imageIndexes]);

  useEffect(() => {
    setNav1(sliderRef1);
    setNav2(sliderRef2);
  }, []);

  const next = () => {
    sliderRef1.slickNext();
  };
  const previous = () => {
    sliderRef1.slickPrev();
  };

  return (
    <Grid
      container
      className={`slider-container   mb-10 lg:mb-0`}
      spacing={{ sm: 2, md: 2, lg: 4 }}
    >
      {!variant && (
        <Grid item xs={3.5} className="hidden md:block ">
          <Slider
            asNavFor={nav1}
            ref={(slider) => (sliderRef2 = slider)}
            slidesToShow={3}
            swipeToSlide={true}
            focusOnSelect={true}
            vertical
            arrows={false}
            infinite={false}
          >
            {imgs.map((img) => (
              <div key={img.image}>
                <img
                  src={img.image}
                  alt=""
                  className="h-[233px] object-cover"
                />
              </div>
            ))}
          </Slider>
          <div style={{ textAlign: "center" }} className="relative">
            <button
              className="button absolute bottom-0 right-0 text-white bg-black/[0.7] hover:bg-black w-[48%] h-10"
              onClick={previous}
            >
              <KeyboardArrowUpIcon fontSize="large" />
            </button>
            <button
              className="button absolute bottom-0 left-0 text-white bg-black/[0.7] hover:bg-black w-[48%] h-10"
              onClick={next}
            >
              <KeyboardArrowDownIcon fontSize="large" />
            </button>
          </div>
        </Grid>
      )}

      <Grid item xs={12} sm={!variant ? 8.5 : 12}>
        <Slider
          arrows={false}
          asNavFor={!variant ? nav2 : nav1}
          ref={(slider) => (sliderRef1 = slider)}
          infinite={false}
        >
          {imgs.map((img) => (
            <>
              <div
                className={`relative ${
                  discount && "flex justify-center items-center"
                }`}
              >
                {discount && (
                  <div className="absolute top-4 left-4 bg-black text-white p-1 text-base">
                    -{discount}%
                  </div>
                )}
              </div>
              <div key={img.image}>
                <img
                  src={img.image}
                  alt=""
                  className={`h-[450px]   ${
                    !variant ? "md:h-[725px]" : ""
                  }  object-cover`}
                />
              </div>
            </>
          ))}
        </Slider>
        <div style={{ textAlign: "center" }} className="relative">
          <button
            className={`button absolute left-2 -top-56 ${
              !variant ? "md:-top-96" : ""
            } text-black/[0.7] hover:text-black`}
            onClick={previous}
          >
            <KeyboardArrowLeftIcon fontSize="large" />
          </button>
          <button
            className={`button absolute right-2 -top-56 ${
              !variant ? "md:-top-96" : ""
            } text-black/[0.7] hover:text-black`}
            onClick={next}
          >
            <KeyboardArrowRightIcon fontSize="large" />
          </button>
        </div>
      </Grid>
    </Grid>
  );
}

export default ProductFullSlider;
