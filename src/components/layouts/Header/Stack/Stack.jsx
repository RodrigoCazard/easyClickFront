import * as React from "react";

import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";

// Estilizando el componente Paper para incluir los enlaces
const Items = styled(Paper)(({ theme }) => ({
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

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  opacity: 1,
  boxShadow: "none",
  outline: "none",
  borderRadius: "0px",
}));

export default function DividerStack() {
  return (
    <>
      <div className="xl:block  hidden">
        <Stack
          direction="row"
          alignItems="center"
          spacing={{ md: 2, lg: 4, xl: 6 }}
        >
          <Link to={"/productos/hogar"}>
            <Items
              sx={{
                borderRadius: "0px",
                outline: "none",
                boxShadow: "none",
                backgroundColor: "transparent",
              }}
            >
              <p className="font-notoBold text-xl">
                <a className="link">Hogar</a>
              </p>
            </Items>
          </Link>
          <Link to={"/productos/mascotas"}>
            <Items
              sx={{
                borderRadius: "0px",
                outline: "none",
                boxShadow: "none",
                backgroundColor: "transparent",
              }}
            >
              <p className="font-notoBold text-xl">
                <a>Mascotas</a>
              </p>
            </Items>
          </Link>
          <Link to={"/productos/exhibidores"}>
            <Items
              sx={{
                borderRadius: "0px",
                outline: "none",
                boxShadow: "none",
                backgroundColor: "transparent",
              }}
            >
              <p className="font-notoBold text-xl">
                <a>Exhibidores</a>
              </p>
            </Items>
          </Link>
          <Link to={"/productos/oficina"}>
            <Items
              sx={{
                borderRadius: "0px",
                outline: "none",
                boxShadow: "none",
                backgroundColor: "transparent",
              }}
            >
              <p className="font-notoBold text-xl">
                <a>Oficina</a>
              </p>
            </Items>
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
              <p className="font-bubbleGum font-bold text-4xl transition-all   group flex gap-1">
                <span className="text-proRed transition-all group-hover:-translate-y-1 group-hover:scale-125 duration-300 inline-block delay-75">
                  K
                </span>
                <span className="text-secondary transition-all group-hover:-translate-y-1 group-hover:scale-125 duration-300 inline-block delay-100">
                  i
                </span>
                <span className="text-blue transition-all group-hover:-translate-y-1 group-hover:scale-125 duration-300 inline-block delay-150">
                  d
                </span>
                <span className="text-orange transition-all group-hover:-translate-y-1 group-hover:scale-125 duration-300 inline-block delay-200">
                  s
                </span>
              </p>
            </Item>
          </Link>
        </Stack>
      </div>
    </>
  );
}
