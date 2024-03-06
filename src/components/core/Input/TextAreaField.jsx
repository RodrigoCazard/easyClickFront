import React from "react";

export const TextAreaField = ({
  label,
  name,
  placeholder,
  value,
  onChange,
}) => {
  const handleOnchange = (e) => {
    onChange(e);
  };
  return (
    <div className="mb-4">
      <label className="block text-gray-700">{label}</label>

      <textarea
        type="textarea"
        name={name}
        id=""
        value={value}
        onChange={handleOnchange}
        placeholder={placeholder}
        className="w-full h-40 px-4 py-3 rounded-lg bg-gray-200 mt-2 border-2 focus:border-black focus:bg-white focus:outline-none"
        autoComplete
      />
    </div>
  );
};
