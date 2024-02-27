import React, { useState, useContext, useEffect } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
const AddShippingAddress = () => {
  const {
    addShippingAddress,
    loading,
    error,
    message,
    shipping_addresses,
    shipping_addressesIds,
    shipping_addressesToShow,
  } = useContext(UserContext);

  const [address, setAddress] = useState({
    state: "",
    location: "",
    address: "",
    phone: "",
    name: "",
    type: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    message && console.log(message) && setIsAdding(false);

    error && console.log(error) && setIsAdding(false);

    shipping_addresses && console.log(shipping_addresses) && setIsAdding(false);

    shipping_addressesIds &&
      console.log(shipping_addressesIds) &&
      setIsAdding(false);

    shipping_addressesToShow &&
      console.log(shipping_addressesToShow) &&
      setIsAdding(false);
  }, [
    isAdding,
    message,
    error,
    shipping_addresses,
    shipping_addressesIds,
    shipping_addressesToShow,
  ]);

  const handleForm = (e) => {
    e.preventDefault();

    addShippingAddress(address)
      .then(() => {})
      .finally(() => {
        setIsAdding(true);
      });
  };

  const handleChange = (e) => {
    let value = e.target.value;

    setAddress({ ...address, [e.target.name]: value });

    console.log(address);
  };

  return (
    <>
      <h2>Agregar dirección de envío</h2>

      <form onSubmit={handleForm}>
        <label htmlFor="state">Departamento</label>
        <input
          type="text"
          placeholder="Departamento"
          name="state"
          onChange={handleChange}
        />

        <label htmlFor="location">Localidad</label>
        <input
          type="text"
          placeholder="Localidad"
          name="location"
          onChange={handleChange}
        />

        <label htmlFor="address">Dirección</label>
        <input
          type="text"
          placeholder="Dirección"
          name="address"
          onChange={handleChange}
        />

        <label htmlFor="phone">Teléfono de contacto</label>
        <input
          type="text"
          placeholder="Teléfono de contacto"
          name="phone"
          onChange={handleChange}
        />

        <label htmlFor="name">Nombre Completo</label>
        <input
          type="text"
          placeholder="Nombre Completo"
          name="name"
          onChange={handleChange}
        />

        <input type="hidden" value={"shipping"} name="typeAddress" />

        <button type="submit">Agregar dirección</button>
      </form>
    </>
  );
};

export default AddShippingAddress;
