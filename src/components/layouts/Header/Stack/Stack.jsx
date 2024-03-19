import * as React from "react";

import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";

// Estilizando el componente Paper para incluir los enlaces
const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,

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
    <div className="lg:block  hidden">
      <Stack direction="row" spacing={6}>
        <Link to={"/productos/hogar"}>
          <Item
            sx={{
              borderRadius: "0px",
              outline: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="font-octarineBold">
              <a className="link">Hogar</a>
            </p>
          </Item>
        </Link>
        <Link to={"/productos/mascotas"}>
          <Item
            sx={{
              borderRadius: "0px",
              outline: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="font-octarineBold">
              <a>Mascotas</a>
            </p>
          </Item>
        </Link>
        <Link to={"/productos/exhibidores"}>
          <Item
            sx={{
              borderRadius: "0px",
              outline: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="font-octarineBold">
              <a>Exhibidores</a>
            </p>
          </Item>
        </Link>
        <Link to={"/productos/oficina"}>
          <Item
            sx={{
              borderRadius: "0px",
              outline: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="font-octarineBold">
              <a>Oficina</a>
            </p>
          </Item>
        </Link>
        <Link to={"/productos/kids"}>
          <Item
            sx={{
              borderRadius: "0px",
              outline: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="font-octarineBold">
              <a>Kids</a>
            </p>
          </Item>
        </Link>
      </Stack>
    </div>
  );
}
