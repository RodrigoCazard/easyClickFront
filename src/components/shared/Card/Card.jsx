import React from "react";

const Card = () => {
  return (
    <div className="card w-86 bg-base-100 ">
      <figure className="px-10 pt-10">
        <img
          src="https://daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.jpg"
          alt="Shoes"
          className="rounded-xl object-cover"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">Shoes!</h2>
        <p>If a dog chews shoes whose shoes does he choose?</p>
        <div className="card-actions">
          <button className="border p-2 rounded bg-orange">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
