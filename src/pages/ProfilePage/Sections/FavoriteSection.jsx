import { CircularProgress, Grid } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import ItemCard from "../../../components/shared/Card/ItemCard";
import { UserContext } from "../../../context/UserContext/UserContext";

export const FavoriteSection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const { getFavorites, favoritesIds } = useContext(UserContext);

  useEffect(() => {
    setIsLoading(true);
    getFavorites()
      .then((res) => setProducts(res.payload.docs))
      .catch((error) => {
        console.error("Error al obtener los favoritos:", error);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      {isLoading ? (
        <div className="w-100 flex justify-center items-center h-96 ">
          <CircularProgress color="warning" />
        </div>
      ) : (
        <Grid container spacing={2}>
          {products.length === 0 ? (
            <h2>No hay productos en favorito</h2>
          ) : (
            products.map((product) => (
              <Grid item xs={12} lg={4} md={6} sm={6} key={product._id}>
                <ItemCard product={product} />
              </Grid>
            ))
          )}
        </Grid>
      )}
    </div>
  );
};
