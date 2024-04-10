import {
  CircularProgress,
  Divider,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
} from "@mui/material";

import React, { useContext, useEffect, useState } from "react";
import BasicButton from "../../components/core/Button/BasicButton";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import { TextField } from "../../components/core/Input/TextField";
import { CartContext } from "../../context/CartContext/Cartcontext";
import { Link } from "react-router-dom";

function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`${
        id === open ? "rotate-180" : ""
      } h-5 w-5 transition-transform`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

const CartTotals = ({ step, handleStep }) => {
  const [open, setOpen] = useState(0);
  const [emtpyCart, setEmptyCart] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const { currentCart } = useContext(CartContext);

  useEffect(() => {
    setEmptyCart(currentCart?.items?.length === 0);
    setIsLoading(false);
  }, [currentCart]);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <>
      {isLoading ? (
        <div className="text-center ">
          <CircularProgress color="warning"></CircularProgress>
        </div>
      ) : (
        <Grid container className="bg-black/[0.05] py-8 px-12 flex-flex-col">
          {emtpyCart ? (
            <div className="mx-auto">
              <h3>Explora nuestros productos</h3>
              <Link to={"/productos"} className="flex justify-center mt-8">
                <BasicButton full title={"Ver Productos"}></BasicButton>
              </Link>
            </div>
          ) : (
            <>
              {" "}
              <Grid item xs={12} className="pb-8">
                {step === 0 ? "Total del carrito" : "Tu orden de compra"}
              </Grid>
              <Grid item xs={12}>
                {" "}
                {step !== 1 && (
                  <>
                    <Grid container className="mb-4" rowSpacing={1}>
                      <Grid item xs={7}>
                        <p className="text-base">Producto/s</p>
                      </Grid>
                      <Grid item xs={5}>
                        <p className="text-base">Total</p>
                      </Grid>
                      {currentCart?.items?.map((item) => (
                        <>
                          <Grid item xs={7}>
                            <p className="text-sm text-greyLetter">
                              {item.product.title}
                            </p>
                          </Grid>
                          <Grid item xs={5}>
                            <p className="text-sm text-greyLetter   ">
                              ${item.price.toFixed(2)}
                            </p>
                          </Grid>
                        </>
                      ))}
                    </Grid>
                    <Grid item xs={12}>
                      <Divider sx={{ marginY: 2 }}></Divider>
                    </Grid>
                  </>
                )}
              </Grid>
              <Grid item xs={7} className="  flex justify-between">
                SubTotal:
              </Grid>
              <Grid item xs={5} className="  text-lg font-bold  ">
                ${currentCart?.totals?.subtotal.toFixed(2)}
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ marginY: 2 }}></Divider>
              </Grid>
              <Grid item xs={7} className="flex justify-between">
                Envio
              </Grid>
              <Grid item xs={5}>
                {" "}
                <div>
                  <RadioGroup
                    aria-labelled
                    by="demo-radio-buttons-group-label"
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
                </div>{" "}
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ marginY: 2 }}></Divider>
              </Grid>
              <Grid item xs={7}>
                Costo del envio:
              </Grid>
              <Grid item xs={5} className="  text-lg font-bold  ">
                ${currentCart?.totals?.shipping}
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ marginY: 2 }}></Divider>
              </Grid>
              <Grid item xs={12}>
                <Accordion open={open === 1} icon={<Icon id={1} open={open} />}>
                  <AccordionHeader
                    onClick={() => handleOpen(1)}
                    className="border-none py-0 text-black font-sans font-normal hover:text-brown"
                  >
                    ¿Tienes un cupón?
                  </AccordionHeader>
                  <AccordionBody>
                    <p className="mb-2">Ingresar cupon de descuento</p>
                    <TextField
                      variant
                      noRequired
                      placeholder="Tu cupón"
                      className="w-full"
                    ></TextField>
                  </AccordionBody>
                </Accordion>
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ marginY: 2 }}></Divider>
              </Grid>
              <Grid item xs={7}>
                Total:
              </Grid>
              <Grid item xs={5} className="  text-lg font-bold  ">
                ${currentCart?.totals?.total_price.toFixed(2)}
              </Grid>
              {step !== 0 && (
                <Grid item xs={12} className="flex gap-2">
                  {step !== 1 && (
                    <div className="mt-8 w-full" onClick={() => handleStep(-1)}>
                      <BasicButton
                        full
                        fullWidth
                        title={"Anterior"}
                      ></BasicButton>
                    </div>
                  )}
                  {step !== 4 && (
                    <div className="mt-8 w-full" onClick={() => handleStep(1)}>
                      <BasicButton
                        full
                        fullWidth
                        title={"Siguiente"}
                      ></BasicButton>
                    </div>
                  )}
                </Grid>
              )}
              <Grid item xs={12}>
                {step === 4 && (
                  <div className="mt-8 w-full" onClick={() => handleStep(-1)}>
                    <BasicButton
                      variant={"primary"}
                      full
                      fullWidth
                      title={"Finalizar compra"}
                    ></BasicButton>
                  </div>
                )}
              </Grid>
            </>
          )}
        </Grid>
      )}
    </>
  );
};

export default CartTotals;
