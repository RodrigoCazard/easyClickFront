import Grid from "@mui/material/Grid";

import prodImg from "../../../../public/assets/imgs/mamut-ymago-3-scaled.jpg";
import BasicButton from "../../core/Button/BasicButton";
import ItemCard from "../Card/ItemCard";

const products = [
  {
    id: 1,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 1",
    productPrice: "$1700.00",
    productOldPrice: null,
    delay: 0.1, // Opcional, si quieres aplicar animaciones con delay
  },
  {
    id: 2,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 2",
    productPrice: "$2500.00",
    productOldPrice: "$2800.00",
    delay: 0.2,
  },
  {
    id: 3,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 3",
    productPrice: "$800.00",
    productOldPrice: null,
    delay: 0.2,
  },
  {
    id: 4,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 4",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 5,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 5",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 6,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 6",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 7,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 7",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 8,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 8",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 9,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 9",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
  {
    id: 10,
    imageSrc: prodImg,
    productName: "Mueble ejemplo 10",
    productPrice: "$1289.90",
    productOldPrice: "$1500.00",
    delay: 0.2,
  },
];

const ItemList = () => (
  <>
    <Grid container spacing={3} justifyContent="center" >
      {products.map((product) => (
        <ItemCard key={product.id} product={product} />
      ))}
    </Grid>
    <div className={`text-center mt-10`}>
      <BasicButton title={"Más Hogar"}></BasicButton>
    </div>
  </>
);

export default ItemList;
