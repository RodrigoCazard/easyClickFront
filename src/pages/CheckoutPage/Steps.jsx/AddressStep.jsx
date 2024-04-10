import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../context/UserContext/UserContext";
import { AddressCard } from "../../../components/shared/Card/AddressCard";
import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import BasicButton from "../../../components/core/Button/BasicButton";
import { useNavigate } from "react-router-dom";
import ShippingAddressForm from "../../../components/shared/Form/ShippingAddressForm";

export const AddressStep = () => {
  const { currentUser, token } = useContext(UserContext);
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(null);
  const [noMax, setNoMax] = useState(false);
  const [noMaxBilling, setNoMaxBilling] = useState(false);
  const [open, setOpen] = useState(false);
  const [isBillingAddress, setIsBillingAddress] = useState(false);

  useEffect(() => {
    setNoMax(currentUser?.shipping_addresses.length < 3);
    setNoMaxBilling(currentUser?.billing_address.length < 1);
  }, [currentUser]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const navigate = useNavigate();

  const handleAddressClick = (index) => {
    setSelectedAddressIndex(index);
  };

  const handleAddress = () => {
    navigate("/perfil", { state: 3 });
  };

  return (
    <>
      {token ? (
        <>
          <Dialog open={open} onClose={handleClose}>
            <ShippingAddressForm
              variant
              isBillingAddress={isBillingAddress}
              handleClose={handleClose}
            ></ShippingAddressForm>
            <div
              onClick={handleClose}
              className="bg-black absolute -top-1 right-0 text-white cursor-pointer p-1"
            >
              <CloseIcon />
            </div>
          </Dialog>
          <div className="flex justify-between">
            <div>
              <h2 className="text-4xl mb-2">Direcciones de envio</h2>
              <p className="text-base text-greyLetter mb-6  ">
                Elije tu direccion de envio
              </p>
            </div>
            <div onClick={() => handleAddress(true)}>
              <BasicButton
                full
                title={"Gestionar direcciones"}
                disabled={!noMax}
              ></BasicButton>
            </div>
          </div>

          <Grid container spacing={4}>
            {currentUser.shipping_addresses.map((address, index) => (
              <AddressCard
                address={address}
                key={index}
                selected={selectedAddressIndex === index}
                onClick={() => handleAddressClick(index)}
              ></AddressCard>
            ))}
            {noMax && (
              <Grid item xs={4}>
                <div
                  onClick={() => {
                    setIsBillingAddress(false);
                    handleClickOpen();
                  }}
                  className="flex flex-col  justify-center text-center   items-center h-full cursor-pointer transition hover:scale-105 hover:text-brown"
                >
                  <AddCircleOutlineIcon
                    sx={{ fontSize: 50 }}
                  ></AddCircleOutlineIcon>
                  <h3>Agregar una nueva direccion</h3>
                </div>
              </Grid>
            )}
          </Grid>
          <div>
            <h2 className="text-4xl mb-2 mt-6">Direccion de facturacion</h2>

            {noMaxBilling ? (
              <div
                onClick={() => {
                  setIsBillingAddress(true);
                  handleClickOpen();
                }}
                className="flex flex-col mt-12 justify-center text-center   items-center h-full cursor-pointer transition hover:scale-105 hover:text-brown"
              >
                <AddCircleOutlineIcon
                  sx={{ fontSize: 50 }}
                ></AddCircleOutlineIcon>
                <h3>Agregar una nueva direccion</h3>
              </div>
            ) : (
              <div>
                <h2>{currentUser.billing_address[0]?.name}</h2>
                <h2>{currentUser.billing_address[0]?.phone}</h2>
                <h2>{currentUser.billing_address[0]?.state}</h2>
                <h2>{currentUser.billing_address[0]?.location}</h2>
                <h2>{currentUser.billing_address[0]?.address}</h2>
                <h2>{currentUser.billing_address[0]?.commentary}</h2>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <h2 className="text-4xl mb-8">Dirección de envio</h2>
          <ShippingAddressForm
            isBillingAddress={isBillingAddress}
            handleClose={handleClose}
            noAdd
          ></ShippingAddressForm>
          <h2 className="mt-10 cursor-pointer hover:text-brown">
            ¿Necesitas una direccion de facturacion diferente?
          </h2>
        </>
      )}
    </>
  );
};
