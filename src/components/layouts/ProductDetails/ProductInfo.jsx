import React, { useState } from "react";
import Section from "../Section/Section";
import { motion } from "framer-motion";
// Componentes a renderizar según el botón seleccionado
const DescripcionComponent = () => (
  <motion.div
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    Contenido de Descripcion
  </motion.div>
);
const InformacionComponent = () => (
  <motion.div
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    Contenido de Informacion adicional
  </motion.div>
);
const ResenasComponent = () => (
  <motion.div
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    Contenido de Reseñas
  </motion.div>
);

export const ProductInfo = () => {
  const buttons = [
    {
      id: "descripcion",
      label: "Descripcion",
      component: DescripcionComponent,
    },
    {
      id: "informacion",
      label: "Informacion adicional",
      component: InformacionComponent,
    },
    { id: "resenas", label: "Reseñas", component: ResenasComponent },
  ];

  const [selectedButton, setSelectedButton] = useState(buttons[0].id);

  const handleButtonClick = (buttonId) => {
    setSelectedButton(buttonId);
  };

  const SelectedComponent = buttons.find(
    (button) => button.id === selectedButton
  )?.component;

  return (
    <div>
      <hr />
      <div className="flex gap-5 justify-center">
        {buttons.map((button) => (
          <button
            key={button.id}
            className={`h-24 px-10 border-b-[3px] transition duration-500 ${
              selectedButton === button.id
                ? " border-black "
                : "border-transparent "
            }`}
            onClick={() => handleButtonClick(button.id)}
          >
            {button.label}
          </button>
        ))}
      </div>
      <hr />

      <Section content={<SelectedComponent />}></Section>
    </div>
  );
};
