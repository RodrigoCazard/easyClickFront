import { Backdrop, CircularProgress, Divider, Grid } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
import { TextField } from "../../../components/core/Input/TextField";
import BasicButton from "../../../components/core/Button/BasicButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { motion } from "framer-motion";

import { Option, Select, input } from "@material-tailwind/react";
import { TextAreaField } from "../../../components/core/Input/TextAreaField";
import { toast } from "react-toastify";
import { validateAddress } from "../../../utilities/Validation/inputValidation";
import ShippingAddressForm from "../../../components/shared/Form/ShippingAddressForm";
export const AddressSection = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [isBillingAddress, setIsBillingAddress] = useState(false);

  const {
    shipping_addresses,
    billing_address,

    deleteAddress,
  } = useContext(UserContext);

  const [sendFormShow, setSendFormShow] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const handleSelectedAddress = (address) => {
    setSelectedAddress(String(address));
  };

  const deleteShippingAddress = (id) => {
    setIsLoading(true);
    deleteAddress("shipping", id)
      .then((res) => {
        toast.success(res.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const deleteBillingAddress = (id) => {
    setIsLoading(true);
    deleteAddress("billing", id)
      .then((res) => {
        console.log(res);
        toast.success(res.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleSetSendFormShow = () => {
    setSendFormShow(!sendFormShow);
  };

  const ShippingAddress = ({ billing }) => {
    return (
      <>
        {!billing ? (
          <>
            {" "}
            <div className="w-72 mb-4">
              <Select
                className="flex"
                label="Direcciones"
                value={shipping_addresses[selectedAddress]?.address}
              >
                {shipping_addresses &&
                  shipping_addresses.map((each, index) => (
                    <Option
                      value={each.address}
                      onClick={() => handleSelectedAddress(index)}
                      key={index}
                    >
                      {each.address}
                    </Option>
                  ))}
              </Select>
            </div>
            {selectedAddress && (
              <div className="text-greyLetter mb-12">
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.state}
                </p>
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.location}
                </p>
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.address}
                </p>
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.phone}
                </p>
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.name}
                </p>
                <p className="mb-2">
                  {shipping_addresses[selectedAddress]?.commentary}
                </p>
              </div>
            )}
            {selectedAddress && (
              <div
                onClick={() => {
                  deleteShippingAddress(
                    shipping_addresses[selectedAddress]._id
                  );
                }}
              >
                <BasicButton full title={"Eliminar"} fullWidth></BasicButton>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="text-greyLetter mb-12">
              <p className="mb-2">{billing_address?.state}</p>
              <p className="mb-2">{billing_address?.location}</p>
              <p className="mb-2">{billing_address?.address}</p>
              <p className="mb-2">{billing_address?.phone}</p>
              <p className="mb-2">{billing_address?.name}</p>
              <p className="mb-2">{billing_address?.commentary}</p>
            </div>

            <div
              onClick={() => {
                deleteBillingAddress(billing_address._id);
              }}
            >
              <BasicButton full title={"Eliminar"} fullWidth></BasicButton>
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <div>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
        >
          <CircularProgress color="warning" size={60} thickness={3} />
        </Backdrop>
      )}
      <p className="pb-10">
        {" "}
        Las siguientes direcciones seran usadas a en el checkout de tus compras.
      </p>
      {!sendFormShow ? (
        <Grid container columnSpacing={5} rowSpacing={5}>
          <Grid item xs={12} lg={6}>
            <motion.div
              className="px-7 py-4 border "
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              // exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-between ">
                <p>Direcciones de envio</p>
                <a
                  onClick={() => {
                    setIsBillingAddress(false);
                    handleSetSendFormShow();
                  }}
                  className="cursor-pointer underline"
                >
                  Agregar
                </a>
              </div>
              <hr className="my-5"></hr>
              {shipping_addresses?.length === 0 ? (
                <p className="text-greyLetter">
                  No tienes ninguna direccion agregada.
                </p>
              ) : (
                <ShippingAddress></ShippingAddress>
              )}
            </motion.div>
          </Grid>
          <Grid item xs={12} lg={6}>
            <motion.div
              className="px-7 py-4 border "
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              // exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-between ">
                <p>Direccion de facturación</p>
                <a
                  onClick={() => {
                    setIsBillingAddress(true);
                    handleSetSendFormShow();
                  }}
                  className="cursor-pointer underline"
                >
                  Agregar
                </a>
              </div>
              <hr className="my-5"></hr>

              {!billing_address ? (
                <p className="text-greyLetter">
                  No tienes ninguna direccion agregada.
                </p>
              ) : (
                <ShippingAddress billing></ShippingAddress>
              )}
            </motion.div>
          </Grid>
        </Grid>
      ) : (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="cursor-pointer mb-5 flex items-center"
            onClick={handleSetSendFormShow}
          >
            {" "}
            <ArrowBackOutlinedIcon fontSize="small"></ArrowBackOutlinedIcon>
            Volver
          </p>
          <ShippingAddressForm
            isBillingAddress={isBillingAddress}
            handleSetSendFormShow={handleSetSendFormShow}
          ></ShippingAddressForm>
        </motion.div>
      )}
    </div>
  );
};
