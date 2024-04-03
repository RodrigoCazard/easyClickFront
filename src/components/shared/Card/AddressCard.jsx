import React from "react";
import { Grid } from "@mui/material";

export const AddressCard = ({ address, selected, onClick }) => {
  return (
    <Grid item xs={4}>
      <div
        className={`h-80   flex flex-col border-2 rounded-md shadow-sm cursor-pointer p-4 gap-2 transition ${
          selected ? "bg-brown   text-white" : "border-black"
        }`}
        onClick={onClick}
      >
        <h2>{address.name}</h2>
        <h2>{address.phone}</h2>
        <h2>{address.state}</h2>
        <h2>{address.location}</h2>
        <h2>{address.address}</h2>
        <h2>{address.commentary}</h2>
      </div>
    </Grid>
  );
};
