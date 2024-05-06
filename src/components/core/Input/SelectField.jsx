import React from "react";
import Select from "react-select";

const SelectField = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  options,
  small,
  noRequired,
  variant,
  disabled,
}) => {
  const handleChange = (e) => {
    onChange(e, name);
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: variant ? "white" : "#EDF2F7",
      borderColor: "black",
      borderRadius: "0.375rem",
      minHeight: "3.5rem",
      boxShadow: "none",
      "&:hover": {
        borderColor: "black",
      },
    }),
    menu: (provided) => ({
      ...provided,
      marginTop: "0.25rem",
    }),
  };

  return (
    <div className={`${variant ? "mb-0" : "mb-4"}`}>
      <label className="block text-gray-700">
        {label}
        {!noRequired && <span className="text-proRed">*</span>}
      </label>
      <Select
        name={name}
        value={{ value: value, label: value }}
        onChange={handleChange}
        options={options?.map((option) => ({
          value: option.isoCode,
          label: option?.name?.replace(" Department", ""),
        }))}
        isDisabled={disabled}
        placeholder={placeholder}
        styles={customStyles}
      />
      <small className="text-greyLetter">{small}</small>
    </div>
  );
};

export default SelectField;
