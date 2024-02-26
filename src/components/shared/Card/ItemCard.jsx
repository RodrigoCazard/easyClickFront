import React from "react";
import img from "../../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";
import ProductPopUp from "../ProductPopUp/ProductPopUp";

const ItemCard = () => {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  return (
    <>
      <a className="group block overflow-hidden">
        <div className="relative h-[350px] sm:h-[450px]">
          <img
            src={img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-100 group-hover:blur-sm transition duration-300"
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-center transition-opacity duration-300 h-fit w-[180px]">
            <button className="bg-black font-bold hover:bg-white my-2 hover:text-black  text-white px-4 py-2 rounded-lg transform scale-0 group-hover:scale-100 transition-all duration-300 ">
              Agregar al carrito
            </button>
            <button
              onClick={handleOpen}
              className="bg-black font-bold hover:bg-white my-2 hover:text-black  text-white px-4 py-2 rounded-lg transform scale-0 group-hover:scale-100   transition-all duration-300"
            >
              Ver Detalles
            </button>
          </div>
        </div>

        <div className="relative bg-white pt-3 sm:ml-4  sm:text-start text-center">
          <h3 className="text-md text-gray-700 group-hover:underline group-hover:underline-offset-4 font-octarineBold ">
            Mueble de ejemplo
          </h3>

          <p className="mt-1.5 tracking-wide text-gray-900 font-octarineBold">
            $1899.98
          </p>
        </div>
      </a>
      <ProductPopUp open={open} handleClose={handleOpen}></ProductPopUp>
    </>
  );
};

export default ItemCard;
