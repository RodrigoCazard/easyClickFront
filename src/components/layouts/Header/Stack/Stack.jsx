import * as React from "react";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

// Estilizando el componente Paper para incluir los enlaces
const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  fontSize: "0.84rem",
  color: "#080403",
  padding: theme.spacing(1),
  opacity: 0.85,
  backgroundColor: "transparent",
  boxShadow: "none",
  outline: "none",
  borderRadius: "0px",
  "& a": {
    position: "relative",
    textDecoration: "none",
    color: "inherit",
    "&::after": {
      content: '""',
      position: "absolute",
      width: "0%",
      height: "2px",
      bottom: "-5px",
      backgroundColor: "#000",
      transition: "width 0.5s ease, left 0.5s ease",
      left: "0",
    },
    "&:hover::after": {
      width: "100%",
    },
  },
}));

export default function DividerStack() {
  return (
    <div>
      <Stack direction="row" spacing={6}>
        <Item
          sx={{
            borderRadius: "0px",
            outline: "none",
            boxShadow: "none",
            backgroundColor: "transparent",
          }}
        >
          <p className="font-octarineBold">
            <a href="" className="link">
              Hogar
            </a>
          </p>
        </Item>
        <Item
          sx={{
            borderRadius: "0px",
            outline: "none",
            boxShadow: "none",
            backgroundColor: "transparent",
          }}
        >
          <p className="font-octarineBold">
            <a href="">Mascotas</a>
          </p>
        </Item>
        <Item
          sx={{
            borderRadius: "0px",
            outline: "none",
            boxShadow: "none",
            backgroundColor: "transparent",
          }}
        >
          <p className="font-octarineBold">
            <a href="">Exhibidores</a>
          </p>
        </Item>
        <Item
          sx={{
            borderRadius: "0px",
            outline: "none",
            boxShadow: "none",
            backgroundColor: "transparent",
          }}
        >
          <p className="font-octarineBold">
            <a href="">Ventas por mayor</a>
          </p>
        </Item>
      </Stack>
    </div>
  );
}
