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
  boxShadow: 'none',
  outline: 'none',
  borderRadius: '0px'
}));

const animationStyles = `
  @keyframes changeGradient {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  .animatedGradientText {
    background: linear-gradient(90deg, #FFE66D 0% , #FF6B6B 50% , #00C9FF 100%);
    background-size: 300% 200%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: changeGradient 5s ease infinite;
  }
`;

export default function DividerStack() {
  return (
    <>
      <style>{animationStyles}</style>

      <div className="lg:block  hidden">
        <Stack direction="row" alignItems="center" spacing={6}>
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

              {/* Texto con gradiente de colores primarios de fondo para una categoria de kids */}
              <p className="font-bubbleGum font-bold text-4xl animatedGradientText">
                <a>Kids</a>
              </p>
            </Item>
          </Link>
        </Stack>
      </div>

    </>
  );
}
