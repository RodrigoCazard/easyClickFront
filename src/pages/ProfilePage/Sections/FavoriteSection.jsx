import { CircularProgress, Grid } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import ItemCard from "../../../components/shared/Card/ItemCard";
import { UserContext } from "../../../context/UserContext/UserContext";

export const FavoriteSection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState(null);
  const { getFavorites } = useContext(UserContext);

  useEffect(() => {
    setIsLoading(true);
    getFavorites()
      .then((res) => setProducts(res.payload))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      {isLoading ? (
        <CircularProgress color="warning"></CircularProgress>
      ) : (
        <Grid container spacing={2}>
          {products.length === 0 ? (
            <>
              <h2>No hay productos en favorito</h2>
            </>
          ) : (
            <>
              {" "}
              {products?.map((product) => (
                <Grid item xs={12} lg={4} md={6} sm={6} key={product._id}>
                  <ItemCard product={product} />
                </Grid>
              ))}
            </>
          )}
        </Grid>
      )}
    </div>
  );
};
