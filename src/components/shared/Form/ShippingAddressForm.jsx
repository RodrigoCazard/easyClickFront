import React, { useContext, useState } from "react";
import { Grid } from "@mui/material";
import { TextField } from "../../../components/core/Input/TextField";
import { TextAreaField } from "../../../components/core/Input/TextAreaField";
import BasicButton from "../../../components/core/Button/BasicButton";
import { validateAddress } from "../../../utilities/Validation/inputValidation";
import { toast } from "react-toastify";
import { UserContext } from "../../../context/UserContext/UserContext";

const ShippingAddressForm = ({
  variant,
  isBillingAddress,
  handleSetSendFormShow,
  handleClose,
  isGuest,
  noAdd,
}) => {
  const { addShippingAddress, addBillingAddress } = useContext(UserContext);

  const [address, setAddress] = useState({
    state: "",
    location: "",
    address: "",
    phone: "",
    name: "",
    commentary: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]:
        name === "phone"
          ? value
          : value.charAt(0).toUpperCase() + value.slice(1),
    }));
  };

  const handleSubmit = (e) => {
    console.log(isBillingAddress);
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
          <TextField
            label="Departamento"
            placeholder="Tu departamento"
            name="state"
            onChange={handleChange}
            value={address.state}
          ></TextField>
        </Grid>
        <Grid item xs={12} lg={6}>
          <TextField
            label="Localidad"
            placeholder="Tu localidad"
            name="location"
            onChange={handleChange}
            value={address.location}
          ></TextField>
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
