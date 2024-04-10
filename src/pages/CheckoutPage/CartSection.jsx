import { CircularProgress, Grid } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";

import CartTotals from "./CartTotals";
import { ProductsStep } from "./Steps.jsx/ProductsStep";
import { AddressStep } from "./Steps.jsx/AddressStep";
import { PaymentStep } from "./Steps.jsx/PaymentStep";
import { UserContext } from "../../context/UserContext/UserContext";
import { LoginOrGuest } from "./Steps.jsx/LoginOrGuest";
import { ConfirmationStep } from "./Steps.jsx/ConfirmationStep";
export const CartSection = () => {
  const { token } = useContext(UserContext);
  console.log(token);

  const [step, setStep] = useState(0);

  useEffect(() => {
    if (token) {
      setStep(1);
    }
  }, [token]);

  const handleStep = (newStep) => {
    const updatedStep = step + newStep;
    if (updatedStep >= 0 && updatedStep <= 5) {
      setStep(updatedStep);
    }
  };

  const stepRender = {
    0: <LoginOrGuest handleStep={handleStep}></LoginOrGuest>,
    1: <ProductsStep></ProductsStep>,
    2: <AddressStep></AddressStep>,
    3: <PaymentStep></PaymentStep>,
    4: <ConfirmationStep></ConfirmationStep>,
  };

  return (
    <Grid container spacing={6}>
      {step === "" ? (
        <Grid item lg={7.5} xs={12}>
          <CircularProgress color="warning" />
        </Grid>
      ) : (
        <Grid item lg={7.5} xs={12}>
          {stepRender[step]}
        </Grid>
      )}
      <Grid item lg={4.5} xs={12}>
        <CartTotals step={step} handleStep={handleStep}></CartTotals>
      </Grid>
    </Grid>
  );
};
