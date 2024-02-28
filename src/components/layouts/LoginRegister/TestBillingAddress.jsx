import React, { useState, useContext, useEffect } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
const AddBillingAddress = () => {
      const {
            addBillingAddress,
            loading,
            error,
            message,
            billing_address,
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

            billing_address && console.log(billing_address) && setIsAdding(false);

      }, [
            isAdding,
            message,
            error,
            billing_address
      ]);

      const handleForm = (e) => {

            e.preventDefault();

            addBillingAddress(address)
                  .then(() => { })
                  .finally(() => {
                        setIsAdding(true);
                  });
      };

      const handleChange = (e) => {
            let value = e.target.value;

            setAddress({ ...address, [e.target.name]: value });

      };

      return (
            <>
                  <h2 style={{
                        marginTop: "20px"
                  }}>Agregar dirección de facturación</h2>

                  <form onSubmit={handleForm}>
                        <label htmlFor="state">Departamento</label>
                        <input
                              type="text"
                              placeholder="Departamento"
                              name="state"
                              onChange={handleChange}
                        />

                        <br />

                        <label htmlFor="location">Localidad</label>
                        <input
                              type="text"
                              placeholder="Localidad"
                              name="location"
                              onChange={handleChange}
                        />

                        <br />

                        <label htmlFor="address">Dirección</label>
                        <input
                              type="text"
                              placeholder="Dirección"
                              name="address"
                              onChange={handleChange}
                        />

                        <br />

                        <label htmlFor="phone">Teléfono de contacto</label>
                        <input
                              type="text"
                              placeholder="Teléfono de contacto"
                              name="phone"
                              onChange={handleChange}
                        />

                        <br />

                        <label htmlFor="name">Nombre de contacto</label>
                        <input
                              type="text"
                              placeholder="Nombre de contacto"
                              name="name"
                              onChange={handleChange}
                        />

                        <br />

                        <input type="hidden" value={"billing"} name="typeAddress" />

                        <button type="submit" style={{
                              marginTop: "20px",
                              border: "1px solid black",
                              padding: "5px"
                        }}>Agregar dirección</button>
                  </form>
            </>
      );
};

export default AddBillingAddress;
