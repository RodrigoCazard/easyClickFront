// import React, { useState, useContext, useEffect } from 'react';
// import { UserContext } from '../../../context/UserContext/UserContext.jsx';

// import AddBillingAddress from './TestBillingAddress.jsx';

// import AddShippingAddress from './TestShippingAddress.jsx';

// import { Divider } from '@mui/material';

// const TestAddAddress = ({ type }) => {

//       return (

//             type === "shipping" ? <AddShippingAddress /> : <AddBillingAddress />

//       )

// };

// const TestShowAddress = () => {

//       const {
//             shipping_addresses,
//             billing_address
//       } = useContext(UserContext);

//       return (

//             <>
//                   <h2>Direcciones </h2>

//                   <h2 style={{
//                         marginTop: "20px"
//                   }}>Direcciones de envío</h2>

//                   {!shipping_addresses && <p style={{
//                         marginBottom: "10px"
//                   }}>No hay direcciones de envío</p>}

//                   {shipping_addresses && shipping_addresses.length === 0 && <p style={{
//                         marginBottom: "10px"
//                   }}>No hay direcciones de envío</p>}

//                   {shipping_addresses && shipping_addresses.length >= 1 &&
//                         <ul style={{
//                               listStyle: "none",
//                               marginTop: "10px"
//                         }}>

//                               {shipping_addresses && shipping_addresses.map((address) => (
//                                     <>
//                                           <li key={address.state} style={{
//                                                 marginBottom: "10px"
//                                           }}>Departamento: {address.state}</li>
//                                           <li key={address.location} style={{
//                                                 marginBottom: "10px"
//                                           }}>Localidad: {address.location}</li>
//                                           <li key={address.address} style={{
//                                                 marginBottom: "10px"
//                                           }}>Dirección: {address.address}</li>
//                                           <li key={address.phone} style={{
//                                                 marginBottom: "10px"
//                                           }}>Teléfono de contacto: {address.phone}</li>
//                                           <li key={address.name} style={{
//                                                 marginBottom: "10px"
//                                           }}>Nombre: {address.name}</li>

//                                           <Divider />
//                                     </>
//                               ))}

//                         </ul>

//                   }

//                   <Divider />

//                   <h2 style={{
//                         marginTop: "20px"
//                   }}>Dirección de facturación</h2>

//                   {!billing_address && <p style={{
//                         marginBottom: "10px"
//                   }}>No hay dirección de facturación</p>
//                   }

//                   {billing_address && billing_address._id &&

//                         <ul style={{
//                               listStyle: "none",
//                               marginTop: "10px"
//                         }}>
//                               <li>Departamento: {billing_address?.state}</li>
//                               <li>Localidad: {billing_address?.location}</li>
//                               <li>Dirección: {billing_address?.address}</li>
//                               <li>Teléfono de contacto: {billing_address?.phone}</li>
//                               <li>Nombre: {billing_address?.name}</li>
//                         </ul>

//                   }

//                   <Divider />

//             </>

//       )

// }

// const TestDeleteAddress = () => {
//       const {
//             deleteAddress,
//             shipping_addresses,
//             billing_address,
//             message,
//             error
//       } = useContext(UserContext);

//       const [selectedAddressId, setSelectedAddressId] = useState(shipping_addresses && shipping_addresses[0]?._id || "");
//       const [isDeleting, setIsDeleting] = useState(false);

//       const [actionType, setActionType] = useState("add");
//       const [addressType, setAddressType] = useState("shipping");

//       const handleDelete = (type, id) => {

//             console.log(type, id);

//             deleteAddress(type, id)
//                   .finally(() => {
//                         setIsDeleting(true);

//                         setTimeout(() => {
//                               setIsDeleting(false);
//                         }, 1500);
//                   });
//       };

//       const handleAddressChange = (e) => {
//             setSelectedAddressId(e.target.value);
//       };

//       useEffect(() => {
//             message && console.log(message) && setIsAdding(false);

//             error && console.log(error) && setIsAdding(false);

//             shipping_addresses && console.log(shipping_addresses) && setIsAdding(false);

//             billing_address && console.log(billing_address) && setIsAdding(false);

//       }, [
//             isDeleting,
//             message,
//             error,
//             billing_address
//       ]);

//       return (
//             <div>

//                   <button style={{
//                         marginTop: "20px",
//                         border: "1px solid black",
//                         padding: "5px"
//                   }} onClick={() => {
//                         setActionType("add");
//                         setAddressType("shipping");
//                   }}>Agregar dirección de envío</button>

//                   <button style={{
//                         marginLeft: "10px",
//                         border: "1px solid black",
//                         padding: "5px"
//                   }} onClick={() => {
//                         setActionType("add");
//                         setAddressType("billing");
//                   }}>Agregar dirección de facturación</button>

//                   <button style={{
//                         marginLeft: "10px",
//                         border: "1px solid black",
//                         padding: "5px",
//                         marginBottom: "20px"
//                   }} onClick={() => {
//                         setActionType("delete")
//                   }}>Eliminar dirección</button>

//                   <br />

//                   {!isDeleting &&
//                         <>
//                               <TestShowAddress />
//                               {actionType === "add" && <TestAddAddress type={addressType} />}
//                               <h2 style={{
//                                     marginTop: "20px"
//                               }}>Shipping Addresses</h2>
//                               <select
//                                     name="shipping_addresses"
//                                     id="shipping_addresses"
//                                     onChange={handleAddressChange}
//                                     value={selectedAddressId}
//                               >
//                                     {shipping_addresses && shipping_addresses.map((address) => (
//                                           <option key={address._id} value={address._id}>
//                                                 {address.address}
//                                           </option>
//                                     ))}
//                               </select>

//                               <button onClick={() => handleDelete("shipping", selectedAddressId)}>Delete</button>

//                               <h2>Billing Address</h2>
//                               <button onClick={() => {
//                                     console.log(billing_address)
//                                     handleDelete("billing", billing_address._id)

//                               }}>Delete</button>

//                         </>
//                   }

//             </div>
//       );
// };

// export default TestDeleteAddress;
