import React, { useState } from "react";
import Img from "../../../../public/assets/imgs/WholeSale/tributaire_homepage-banner.jpg";
import ButtonGreen from "../../core/Button/Button";
import BasicButton from "../../core/Button/BasicButton";
import { TextField } from "../../core/Input/TextField";
import { TextAreaField } from "../../core/Input/TextAreaField";

import { sendWholeSale } from "../../../utilities/WholeSale/wholeSale";
import { Backdrop, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";

const Wholesale = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [wholeSaleContact, setWholeSaleContact] = useState({
    name: "",
    email: "",
    consult: "",
  });

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const sendConsult = () => {
    if (
      !wholeSaleContact.name ||
      !wholeSaleContact.email ||
      !wholeSaleContact.consult
    ) {
      toast.error("Completa todos los campos");
    } else if (!isValidEmail(wholeSaleContact.email)) {
      toast.error("El correo electrónico no es válido");
    } else {
      setIsLoading(true);
      sendWholeSale(wholeSaleContact)
        .then((res) => console.log(res))
        .finally(() => setIsLoading(false));
      setWholeSaleContact({
        name: "",
        email: "",
        consult: "",
      });
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setWholeSaleContact((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  };

  return (
    <div className="relative w-full h-[800px] ">
      <div className="bg-black/[0.4] w-full h-full absolute "></div>
      <img
        src="https://source.unsplash.com/random"
        className="w-full h-full object-cover  "
        alt="Wholesale Background"
      ></img>

      <div className=" text-white container mx-auto absolute inset-0 flex items-center xl:justify-end justify-center text-center  ">
        {isLoading && (
          <Backdrop
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={open}
          >
            <CircularProgress color="warning" size={60} thickness={3} />
          </Backdrop>
        )}
        <div className="w-[650px] bg-white text-black border-2   py-16 px-5 sm:px-12 md:px-24 rounded-sm ">
          <h4 className="text-lg  text-brown">REQUEST A CALL BACK</h4>
          <h3 className="mb-8 text-3xl mt-4 ">
            NEED A CONSULTANT FOR YOUR BUSINESS?
          </h3>{" "}
          <TextField
            noRequired
            name={"name"}
            placeholder={"Tu nombre"}
            value={wholeSaleContact.name}
            onChange={handleChange}
          ></TextField>
          <TextField
            noRequired
            name={"email"}
            placeholder={"Tu correo electronico"}
            value={wholeSaleContact.email}
            onChange={handleChange}
          ></TextField>
          <TextAreaField
            name={"consult"}
            placeholder={"Tu consulta"}
            value={wholeSaleContact.consult}
            onChange={handleChange}
            height={36}
          ></TextAreaField>
          <div className="mt-6" onClick={sendConsult}>
            <BasicButton
              title={"Enviar consulta"}
              full
              fullWidth
              variant={"primary"}
            />
          </div>
          <p className="mt-8 text-sm text-greyLetter">
            We are committed to protecting your privacy. We will never collect
            information about you without your explicit consent.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;
