import Grid from "@mui/material/Grid";
import BasicButton from "../../core/Button/BasicButton";
import ItemCard from "../Card/ItemCard";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import { getAll, getAllProducts } from "../../../utilities/Products/Products";
import { CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";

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

const buttons = [
  {
    id: "new",
    label: "Nuevos",
    // component: DescripcionComponent,
  },
  {
    id: "rate",
    label: "Destacados",
    //  component: ResenasComponent
  },
  {
    id: "sale",
    label: "Ofertas",
    // component: InformacionComponent,
  },
];

const ItemList = ({ variant }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedButton, setSelectedButton] = useState("new");

  useEffect(() => {
    setIsLoading(true);

    getAll(selectedButton)
      .then((res) => {
        setProducts(res.payload.docs);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
      });
  }, [selectedButton]);

  const handleButtonClick = (buttonId) => {
    setSelectedButton(buttonId);
  };

  return (
    <>
      <div className="flex justify-center flex-col items-center">
        <p
          className={` text-3xl uppercase  text-brownHover pb-1 ${
            variant && "mb-10"
          } `}
        >
          {!variant ? "Nuestros productos" : "Relacionados"}
        </p>
        {!variant && (
          <div className="flex gap-2 mb-10 mt-5 flex-wrap justify-center">
            {buttons.map((button) => (
              <button
                key={button.id}
                className={`h-14 px-10 text-xl font-bold pb-2 border-b-[3px] transition duration-500 ${
                  selectedButton === button.id
                    ? " border-black "
                    : "border-transparent "
                }`}
                onClick={() => handleButtonClick(button.id)}
              >
                {button.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center">
          <CircularProgress color="warning"></CircularProgress>
        </div>
      ) : (
        <Slider {...settings} className="">
          {products.map((product) => (
            <ItemCard
              key={product._id}
              product={product}
              variant
              paramId={product._id}
            />
          ))}
        </Slider>
      )}

      <Link
        to={"/productos"}
        className={`flex w-100 justify-center mt-10 ${variant && "mb-40"}`}
      >
        <BasicButton full title={"Más productos"}></BasicButton>
      </Link>
    </>
  );
};

export default ItemList;
