import { Divider, FormControlLabel, Radio, RadioGroup } from "@mui/material";

import React, { useState } from "react";
import BasicButton from "../../components/core/Button/BasicButton";

const CartTotals = () => {
  const [step, setStep] = useState(0);

  const handleStep = (step) => {
    setStep(step);
  };

  return (
    <div className="bg-black/[0.05] py-8 px-12 flex-flex-col">
      <h3>{step === 0 ? "Total del carrito" : "Tu orden de compra"}</h3>
      <Divider sx={{ marginY: 2 }}></Divider>
      {step !== 0 && (
        <div>
          <div className="flex gap-40">
            <table class="table-auto">
              <thead>
                <tr>
                  <th>Song</th>
                  <th>Artist</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
                  <td>Malcolm Lockyer</td>
                </tr>
                <tr>
                  <td>Witchy Woman</td>
                  <td>The Eagles</td>
                </tr>
                <tr>
                  <td>Shining Star</td>
                  <td>Earth, Wind, and Fire</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Divider sx={{ marginY: 2 }}></Divider>
        </div>
      )}
      <div className="flex justify-between">
        <h2>Envio</h2>
        <div>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="female"
            name="radio-buttons-group"
          >
            <FormControlLabel
              value="female"
              control={<Radio color="warning" />}
              label="Envio Gratis"
            />
            <FormControlLabel
              value="male"
              control={<Radio color="warning" />}
              label="Retira en agenca"
            />
            <FormControlLabel
              value="other"
              control={<Radio color="warning" />}
              label="Interior"
            />
          </RadioGroup>
        </div>
      </div>

      <Divider sx={{ marginY: 2 }}></Divider>
      <h3>Costo del envio:</h3>
      <Divider sx={{ marginY: 2 }}></Divider>
      <h3>Total:</h3>
      <div className="flex gap-2">
        {step !== 0 && (
          <div className="mt-8 w-full" onClick={() => handleStep(0)}>
            <BasicButton full fullWidth title={"Anterior"}></BasicButton>
          </div>
        )}
        <div className="mt-8 w-full" onClick={() => handleStep(1)}>
          <BasicButton full fullWidth title={"Siguiente"}></BasicButton>
        </div>
      </div>
    </div>
  );
};

export default CartTotals;
