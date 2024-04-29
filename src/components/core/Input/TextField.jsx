import React from "react";

export const TextField = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  small,
  noRequired,
  variant,
  type,
}) => {
  const handleOnchange = (e) => {
    onChange(e);
  };
  return (
    <div className={`${variant ? "mb-0" : "mb-4"}`}>
      <label className="block text-gray-700">
        {label}
        {!noRequired && <span className="text-proRed ">*</span>}
      </label>
      <input
        type={type || "text"}
        name={name}
        id=""
        value={value}
        onChange={handleOnchange}
        placeholder={placeholder}
        className={`${
          variant && "bg-white  "
        } w-full px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none`}
        autoComplete
      />
      <small className="text-greyLetter">{small}</small>
    </div>
  );
};
