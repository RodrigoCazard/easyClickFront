// import React, { useState, useContext, useEffect } from "react";
// import { UserContext } from "../../../context/UserContext/UserContext";
// const AddShippingAddress = () => {
//   const {
//     addShippingAddress,
//     loading,
//     error,
//     message,
//     shipping_addresses,
//   } = useContext(UserContext);

//   const [address, setAddress] = useState({
//     state: "",
//     location: "",
//     address: "",
//     phone: "",
//     name: "",
//     type: "",
//   });

//   const [isAdding, setIsAdding] = useState(false);

//   useEffect(() => {
//     message && console.log(message) && setIsAdding(false);

//     error && console.log(error) && setIsAdding(false);

//     shipping_addresses && console.log(shipping_addresses) && setIsAdding(false);

//   }, [
//     isAdding,
//     message,
//     error,
//     shipping_addresses,
//   ]);

//   const handleForm = (e) => {
//     e.preventDefault();

//     addShippingAddress(address)
//       .then(() => { })
//       .finally(() => {
//         setIsAdding(true);
//       });
//   };

//   const handleChange = (e) => {

//     let value = e.target.value;

//     if (e.target.name === "phone") {

//       setAddress({ ...address, [e.target.name]: value });

//     } else {

//       setAddress({ ...address, [e.target.name]: value.charAt(0).toUpperCase() + value.slice(1) });

//     }

//   };

//   return (
//     <>
//       <h2 style={{
//         marginTop: "20px"
//       }}>Agregar dirección de envío</h2>

//       <form onSubmit={handleForm}>
//         <label htmlFor="state">Departamento</label>
//         <input
//           type="text"
//           placeholder="Departamento"
//           name="state"
//           onChange={handleChange}
//           value={address.state}
//         />

//         <br />

//         <label htmlFor="location">Localidad</label>
//         <input
//           type="text"
//           placeholder="Localidad"
//           name="location"
//           onChange={handleChange}
//           value={address.location}
//         />

//         <br />

//         <label htmlFor="address">Dirección</label>
//         <input
//           type="text"
//           placeholder="Dirección"
//           name="address"
//           onChange={handleChange}
//           value={address.address}
//         />

//         <br />

//         <label htmlFor="phone">Teléfono de contacto</label>
//         <input
//           type="text"
//           placeholder="Teléfono de contacto"
//           name="phone"
//           onChange={handleChange}
//           value={address.phone}
//         />

//         <br />

//         <label htmlFor="name">Nombre de contacto</label>
//         <input
//           type="text"
//           placeholder="Nombre de contacto"
//           name="name"
//           onChange={handleChange}
//           value={address.name}
//         />

//         <br />

//         <input type="hidden" value={"shipping"} name="typeAddress" />

//         <button style={{
//           marginTop: "20px",
//           border: "1px solid black",
//           padding: "5px"
//         }} type="submit">Agregar dirección</button>
//       </form>
//     </>
//   );
// };

// export default AddShippingAddress;
