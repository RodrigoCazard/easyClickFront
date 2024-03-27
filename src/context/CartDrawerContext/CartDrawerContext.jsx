import React, { useState, createContext, useContext } from "react";

const CartDrawerContext = createContext();

export const CartDrawerProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    toggleBodyScroll(!isOpen);
  };

  const toggleBodyScroll = (lock) => {
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }
  };

  const contextValue = {
    isOpen,
    toggleSidebar,
  };

  return (
    <CartDrawerContext.Provider value={contextValue}>
      {children}
    </CartDrawerContext.Provider>
  );
};

export const useCartDrawer = () => useContext(CartDrawerContext);
