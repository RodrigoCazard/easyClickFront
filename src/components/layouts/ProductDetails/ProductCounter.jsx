import React, { useEffect, useState } from "react";
import BasicButton from "../../core/Button/BasicButton";
import { toast } from "react-toastify";

const ProductCounter = ({ product, handleOpen, stock }) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => {

    const newQuantity = Number(quantity) + 1;
    if (newQuantity <= stock) {
      setQuantity(newQuantity);
    } else {
      toast.error("No hay suficiente stock");
    }

  };

  const decrement = () => {
    const newQuantity = Number(quantity) - 1;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  useEffect(() => {

    if (quantity > stock) {
      setQuantity(stock);
    } else if (quantity < 1) {
      setQuantity(1);
    }

  }, [stock]);

  return (
    <div className="flex flex-wrap md:flex-nowrap gap-5 md:gap-0">
      <div className="flex mr-7 group ">
        <input
          type="number"
          className="w-16 text-2xl text-center outline-none group-hover:border-black/[0.5]  transition duration-500  border border-r-0 "
          value={quantity}
        />
        <div className="flex flex-col ">
          <button
            onClick={increment}
            className="border h-1/2 px-2 text-2xl w-10 group-hover:border-black/[0.5] transition duration-500 border-b-0"
          >
            +
          </button>
          <button
            onClick={decrement}
            className="border h-1/2 px-2 group-hover:border-black/[0.5]  transition duration-500"
          >
            -
          </button>
        </div>
      </div>

      <BasicButton
        title={"Agregar al carrito"}
        full
        variant={"invert"}
        product={{ ...product, quantity }}
        handleOpen={handleOpen}
      ></BasicButton>
    </div>
  );
};

export default ProductCounter;
