<<<<<<< HEAD
import React from "react";

import { Grid, Button, Container } from "@mui/material";

import styled from "@emotion/styled";

const StyledButton = styled(Button)({
  backgroundColor: "black",
  color: "white",
  fontSize: "12px",
  "&:hover": {
    transition: "0.5s",
    backgroundColor: "white",
    color: "black",
    outline: "1px solid black",
  },
});

const HeroOverlay = () => {
  return (
    <Container maxWidth="lg">
      <Grid
        spacing={1}
        container
        direction="column"
        justifyContent="center"
        className="absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 md:w-8/12 lg:w-6/12 xl:w-4/12 2xl:w-3/12 bg-transparent p-4 rounded-xl 2xl:px-96 xl:px-72 lg:px-48 md:px-24 sm:px-12"
      >
        <Grid item className="text-start ">
          <p>Productos para tu</p>
        </Grid>

        <Grid
          item
          className="text-start"
          style={{
            paddingTop: "0px",
          }}
        >
          <p className="text-[10vw] 2xl:text-[3vw] xl:text-[4vw] lg:text-[5vw] md:text-[5vw] sm:text-[5vw] font-bold ">
            Hogar, mascotas y más
          </p>
        </Grid>

        <Grid item className="text-start">
          <p
            style={{
              color: "grey",
            }}
          >
            Apoyando el cuidado del medio ambiente, ofrecemos las alternativas
            más sencillas y económicas para tu hogar, tus mascotas y más.
          </p>
        </Grid>

        <Grid
          item
          className="text-start "
          style={{
            paddingTop: "2rem",
          }}
        >
          <StyledButton
            variant="contained"
            className="font-octarineBold"
            sx={{
              borderRadius: "20px",
            }}
          >
            Ver Productos
          </StyledButton>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HeroOverlay;
=======
import React from "react";

import { Grid, Button, Container } from "@mui/material";

import styled from "@emotion/styled";

const StyledButton = styled(Button)({
  backgroundColor: "black",
  color: "white",
  fontSize: "12px",
  "&:hover": {
    transition: "0.5s",
    backgroundColor: "white",
    color: "black",
    outline: "1px solid black",
  },
});

const HeroOverlay = () => {
  return (
    <Container maxWidth="lg">
      <Grid
        spacing={1}
        container
        direction="column"
        justifyContent="center"
        className="absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 md:w-8/12 lg:w-6/12 xl:w-4/12 2xl:w-3/12 bg-transparent p-4 rounded-xl 2xl:px-96 xl:px-72 lg:px-48 md:px-24 sm:px-12"
      >
        <Grid item className="text-start ">
          <p>Productos para tu</p>
        </Grid>

        <Grid
          item
          className="text-start"
          style={{
            paddingTop: "0px",
          }}
        >
          <p className="text-[10vw] 2xl:text-[3vw] xl:text-[4vw] lg:text-[5vw] md:text-[5vw] sm:text-[5vw] font-bold ">
            Hogar, mascotas y más
          </p>
        </Grid>

        <Grid item className="text-start">
          <p
            style={{
              color: "grey",
            }}
          >
            Apoyando el cuidado del medio ambiente, ofrecemos las alternativas
            más sencillas y económicas para tu hogar, tus mascotas y más.
          </p>
        </Grid>

        <Grid
          item
          className="text-start "
          style={{
            paddingTop: "2rem",
          }}
        >
          <StyledButton
            variant="contained"
            className="font-octarineBold"
            sx={{
              borderRadius: "20px",
            }}
          >
            Ver Productos
          </StyledButton>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HeroOverlay;
>>>>>>> 7e93f25ab0a694125149ddd306e4295407092710
