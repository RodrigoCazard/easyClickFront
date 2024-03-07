// import React, { useContext, useState } from "react";
// import { UserContext } from "../../context/UserContext/UserContext";
// import { sendWholeSale } from "../../utilities/WholeSale/wholeSale";
// import { sendNewsletter } from "../../utilities/Newsletter/Newsletter";
// import { toast } from "react-toastify";

// export const Test = () => {
//   const [wholeSale, setWholeSale] = useState({
//     name: "",
//     email: "",
//     consult: "",
//   });

//   const [newsletter, setNewsletter] = useState({
//     title: "",
//     subtitle: "",
//     header: "",
//     paragraph: "",
//     secondParagraph: "",
//     img: "",
//     imgDescription: "",
//     siteURL: "",
//   });

//   const handleChangeNewsletter = (e) => {
//     const { name, value } = e.target;
//     setNewsletter((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//     console.log(newsletter);
//   };

//   const sendNewsletterForm = (e) => {
//     e.preventDefault();
//     sendNewsletter(newsletter);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setWholeSale((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//     console.log(wholeSale);
//   };

//   const sendEmail = (e) => {
//     e.preventDefault();
//     if (!wholeSale.name || !wholeSale.email || !wholeSale.consult) {
//       toast.error("Se deben completar todos los campos");
//     } else {
//       sendWholeSale(wholeSale);
//     }
//   };

//   return (
//     <>
//       <div className="p-20 ">
//         <h2>Formulario de Ventas por Mayor</h2>
//         <form className="border-2 border-black w-fit p-5">
//           <div>
//             <label htmlFor="">Nombre</label>
//             <input
//               type="text"
//               name="name"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label htmlFor="">Email</label>
//             <input
//               type="email"
//               name="email"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label htmlFor="">Consulta</label>
//             <input
//               type="textarea"
//               name="consult"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChange}
//             />
//           </div>
//         </form>
//         <button
//           onClick={sendEmail}
//           className="border-2 border-black mt-2 px-4 py-2 hover:bg-black hover:text-white"
//         >
//           Enviar
//         </button>
//       </div>
//       <div className="p-20 ">
//         <h2>Formulario Newsletter</h2>
//         <form className="border-2 border-black w-fit p-5">
//           <div>
//             <label htmlFor="">Título</label>
//             <input
//               type="text"
//               name="title"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChangeNewsletter}
//             />
//           </div>
//           <div>
//             <label htmlFor="">Subtítulo</label>
//             <input
//               type="text"
//               name="subtitle"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChangeNewsletter}
//             />
//           </div>
//           <div className="border-proRed border p-2">
//             <p className="text-xl">Sección</p>
//             <div>
//               <label htmlFor="">Título de la sección</label>
//               <input
//                 type="text"
//                 name="header"
//                 className="border-2 border-black my-2 ml-4"
//                 onChange={handleChangeNewsletter}
//               />
//             </div>
//             <div>
//               <label htmlFor="">Párrafo</label>
//               <input
//                 type="textarea"
//                 name="paragraph"
//                 className="border-2 border-black my-2 ml-4"
//                 onChange={handleChangeNewsletter}
//               />
//             </div>
//             <div>
//               <label htmlFor="">Segundo Párrafo</label>
//               <input
//                 type="textarea"
//                 name="secondParagraph"
//                 className="border-2 border-black my-2 ml-4"
//                 onChange={handleChangeNewsletter}
//               />
//             </div>
//           </div>
//           <div>
//             <label htmlFor="">Imagen</label>
//             <input
//               type="text"
//               name="img"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChangeNewsletter}
//             />
//           </div>
//           <div>
//             <label htmlFor="">Descripción de la imagen</label>
//             <input
//               type="text"
//               name="imgDescription"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChangeNewsletter}
//             />
//           </div>
//           <div>
//             <label htmlFor="">URL</label>
//             <input
//               type="url"
//               name="siteURL"
//               className="border-2 border-black my-2 ml-4"
//               onChange={handleChangeNewsletter}
//             />
//           </div>
//         </form>
//         <button
//           onClick={sendNewsletterForm}
//           className="border-2 border-black mt-2 px-4 py-2 hover:bg-black hover:text-white"
//         >
//           Enviar
//         </button>
//       </div>
//     </>
//   );
// };
