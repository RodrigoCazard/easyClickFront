import { Grid } from "@mui/material";
import React, { useContext, useState } from "react";

import CartTotals from "./CartTotals";
import { ProductsStep } from "./Steps.jsx/ProductsStep";
import { AddressStep } from "./Steps.jsx/AddressStep";
import { PaymentStep } from "./Steps.jsx/PaymentStep";
import { UserContext } from "../../context/UserContext/UserContext";
import { LoginOrGuest } from "./Steps.jsx/LoginOrGuest";
export const CartSection = () => {
  const { token } = useContext(UserContext);

  const [step, setStep] = useState(!token ? 0 : 1);

  const handleStep = (newStep) => {
    const updatedStep = step + newStep;
    if (updatedStep >= 0 && updatedStep <= 3) {
      setStep(updatedStep);
    }
  };

  const stepRender = {
    0: <LoginOrGuest handleStep={handleStep}></LoginOrGuest>,
    1: <ProductsStep></ProductsStep>,
    2: <AddressStep></AddressStep>,
    3: <PaymentStep></PaymentStep>,
  };

  return (
    <Grid container spacing={6}>
      <Grid item xs={7.5}>
        {stepRender[step]}
      </Grid>
      <Grid item xs={4.5}>
        <CartTotals step={step} handleStep={handleStep}></CartTotals>
      </Grid>
    </Grid>
  );
};
