import Grid from "@mui/material/Grid";

import prodImg from "../../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import prodImg2 from "../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import BasicButton from "../../core/Button/BasicButton";
import ItemCard from "../Card/ItemCard";

import Slider from "react-slick";

const products = [
  {
    id: 1,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 1",
    productPrice: "$1700.00",
    productOldPrice: null,
    delay: 0.1, // Opcional, si quieres aplicar animaciones con delay
  },
  {
    id: 2,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 2",
    productPrice: "$2500.00",
    productOldPrice: "$2800.00",
    delay: 0.2,
  },
  {
    id: 3,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 3",
    productPrice: "$800.00",
    productOldPrice: null,
    delay: 0.2,
  },
  {
    id: 4,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 4",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 5,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 5",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 6,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 6",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 7,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 7",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 8,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 8",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 9,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 9",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 10,
    thumbnails: [prodImg, prodImg2],
    productName: "Mueble ejemplo 10",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
];

var settings = {
  infinite: true,
  autoplaySpeed: 10,
  speed: 2000,
  autoplay: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: true,
  responsive: [
    {
      breakpoint: 1450,
      settings: {
        slidesToShow: 4,
        infinite: true,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        infinite: true,
      },
    },

    {
      breakpoint: 900,
      settings: {
        slidesToShow: 2,
        infinite: true,
      },
    },

    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const ItemList = () => (
  <>
    <Slider {...settings}>
      {products.map((product) => (
        <ItemCard key={product.id} product={product} />
      ))}
    </Slider>

    <div className={`text-center mt-10`}>
      <BasicButton title={"Más productos"}></BasicButton>
    </div>
  </>
);

export default ItemList;
