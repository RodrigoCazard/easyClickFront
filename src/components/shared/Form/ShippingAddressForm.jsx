import React, { useContext, useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { TextField } from "../../../components/core/Input/TextField";
import { TextAreaField } from "../../../components/core/Input/TextAreaField";
import BasicButton from "../../../components/core/Button/BasicButton";
import { validateAddress } from "../../../utilities/Validation/inputValidation";
import { toast } from "react-toastify";
import { UserContext } from "../../../context/UserContext/UserContext";
import SelectField from "../../core/Input/SelectField";
import { Country, State, City } from "country-state-city";
const ShippingAddressForm = ({
  variant,
  isBillingAddress,
  handleSetSendFormShow,
  handleClose,
  isGuest,
  noAdd,
}) => {
  const { addShippingAddress, addBillingAddress } = useContext(UserContext);

  const [stateCode, setStateCode] = useState("");

  const [address, setAddress] = useState({
    state: "",
    location: "",
    address: "",
    phone: "",
    name: "",
    commentary: "",
  });

  const handleChange = (e, name) => {
    if (e.label) {
      if (name === "state") {
        setStateCode(e.value);
        setAddress((prevAddress) => ({
          ...prevAddress,
          location: "",
        }));
      }
      setAddress((prevAddress) => ({
        ...prevAddress,
        [name]: e.label,
      }));
    } else {
      const { name, value } = e.target;

      let updatedValue = value;

      if (name === "phone") {
        updatedValue = value.replace(/\D/g, "");
      } else if (name === "name") {
        updatedValue = value.replace(/[^a-zA-Z\s]/g, "");
      }

      setAddress((prevAddress) => ({
        ...prevAddress,
        [name]: updatedValue.charAt(0).toUpperCase() + updatedValue.slice(1), // Capitalizar la primera letra
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const addressToValidate = { ...address };
    delete addressToValidate.commentary;

    const errorMessage = validateAddress(addressToValidate);
    if (errorMessage) {
      toast.error(errorMessage);
    } else {
      if (isBillingAddress) {
        addBillingAddress(address).then(() => {
          !variant ? handleSetSendFormShow() : handleClose();
        });
      } else {
        addShippingAddress(address).then(() => {
          !variant ? handleSetSendFormShow() : handleClose();
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${variant ? "p-10" : "p-0"}  `}>
      <Grid container columnSpacing={5}>
        <Grid item xs={12} lg={6}>
          <TextField
            label="Nombre de contacto"
            placeholder="Tu nombre completo"
            name="name"
            onChange={handleChange}
            value={address.name}
          ></TextField>
        </Grid>
        <Grid item xs={12} lg={6}>
          <TextField
            label="Teléfono de contacto"
            placeholder="Tu telefono"
            name="phone"
            onChange={handleChange}
            value={address.phone}
          ></TextField>
        </Grid>
        <Grid item xs={12} lg={6}>
          {/* Usa el nuevo componente SelectField */}
          <SelectField
            label="Departamento"
            name="state"
            placeholder="Selecciona un departamento"
            value={address.state}
            onChange={handleChange}
            options={State.getStatesOfCountry("UY")}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <SelectField
            label="Localidad"
            placeholder="Tu localidad"
            name="location"
            onChange={handleChange}
            value={address.location}
            options={City.getCitiesOfState("UY", stateCode)}
          ></SelectField>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Dirección"
            placeholder="Tu dirección"
            name="address"
            onChange={handleChange}
            value={address.address}
          ></TextField>
        </Grid>
        <Grid item xs={12}>
          <TextAreaField
            label="Comentario"
            placeholder="Deja tu comentario"
            name="commentary"
            onChange={handleChange}
            value={address.commentary}
          ></TextAreaField>
        </Grid>
      </Grid>
      {!noAdd && (
        <div className="mt-10">
          <BasicButton title={"Agregar dirección"} full />
        </div>
      )}
    </form>
  );
};

export default ShippingAddressForm;
