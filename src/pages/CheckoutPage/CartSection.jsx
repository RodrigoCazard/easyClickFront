import { Grid } from "@mui/material";
import React, { useState } from "react";

import CartTotals from "./CartTotals";
import { ProductsStep } from "./Steps.jsx/ProductsStep";
import { AddressStep } from "./Steps.jsx/AddressStep";
import { PaymentStep } from "./Steps.jsx/PaymentStep";
export const CartSection = () => {
  const [step, setStep] = useState(0);

  const handleStep = (newStep) => {
    const updatedStep = step + newStep;
    if (updatedStep >= 0 && updatedStep <= 2) {
      setStep(updatedStep);
    }
  };

  const stepRender = {
    0: <ProductsStep></ProductsStep>,
    1: <AddressStep></AddressStep>,
    2: <PaymentStep></PaymentStep>,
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
