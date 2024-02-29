import React from 'react';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ZoomInIcon from '@mui/icons-material/ZoomIn';

import prodImg from '../../../public/assets/imgs/mamut-ymago-3-scaled.jpg';

const products = [
      {
            id: 1,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 1',
            productPrice: '$1700.00',
            productOldPrice: null,
            delay: 0.1, // Opcional, si quieres aplicar animaciones con delay
      },
      {
            id: 2,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 2',
            productPrice: '$2500.00',
            productOldPrice: '$2800.00',
            delay: 0.2,
      },
      {
            id: 3,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 3',
            productPrice: '$800.00',
            productOldPrice: null,
            delay: 0.2,
      },
      {
            id: 4,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 4',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 5,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 5',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 6,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 6',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 7,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 7',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 8,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 8',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 9,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 9',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
      {
            id: 10,
            imageSrc: prodImg,
            productName: 'Mueble ejemplo 10',
            productPrice: '$1289.90',
            productOldPrice: '$1500.00',
            delay: 0.2,
      },
];

const ProductImage = styled('img')({
      transition: 'transform 0.3s ease-in-out, filter 0.3s ease-in-out',
      '&:hover': {
            transform: 'scale(1.05)',
            filter: 'blur(2px)',
      },
});

const ProductItem = ({ imageSrc, productName, productPrice, productOldPrice }) => (

      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4} className="group">
            <div className="relative mb-6 h-96 overflow-hidden">
                  <a href="single-product.html" className="block w-full h-full">
                        <ProductImage src={imageSrc} alt="" className="w-full h-full object-cover group-hover:scale-105 group-hover:blur-sm transition-transform duration-300 ease-in-out" />
                  </a>
                  <div className="absolute inset-0 flex flex-col justify-between items-center transition-opacity duration-500 ease-in-out group-hover:opacity-100">
                        <div className="absolute top-0 pt-4 flex justify-between items-center w-full px-4 transition-all duration-500 ease-in-out group-hover:translate-y-0 transform -translate-y-full">
                              <button className="bg-white p-2 rounded-full">
                                    <ZoomInIcon />
                              </button>
                              <button className="bg-white p-2 rounded-full">
                                    <FavoriteBorderOutlinedIcon />
                              </button>
                        </div>
                        <button className="border-black text-white bg-black transition-all duration-500 ease-in-out outline-none border-2 px-6 py-2 w-full uppercase text-sm absolute bottom-0 transform translate-y-full group-hover:translate-y-0 w-full">
                              Agregar al carrito
                        </button>
                  </div>
            </div>
            <div className="text-center pb-16">
                  <p className="text-lg font-semibold mb-1">{productName}</p>
                  <p className="text-base">
                        {productOldPrice && <span className="line-through text-gray-500">{productOldPrice}</span>}
                        <span className="text-gray-800">{productPrice}</span>
                  </p>
            </div>
      </Grid>

);

export const ProductSection = () => (

      <div className="py-20 bg-white mb-28">
            <Container maxWidth="xxl">

                  <div className="text-center mb-20">
                        <p className="text-xl uppercase text-brownHover pb-1">Hogar</p>
                        <p className="text-4xl font-bold pb-2">Nuevos productos</p>
                  </div>
                  <Grid container spacing={3} justifyContent="center">
                        {products.map((product) => (
                              <ProductItem
                                    key={product.id}
                                    imageSrc={product.imageSrc}
                                    productName={product.productName}
                                    productPrice={product.productPrice}
                                    productOldPrice={product.productOldPrice}
                              />
                        ))}
                  </Grid>
                  <div className="text-center mt-20">
                        <button className="border-black text-gray-800 hover:bg-black hover:text-white transition duration-300 ease-in-out outline-none border-2 px-6 py-2 ">
                              Más hogar
                        </button>
                  </div>
            </Container>
      </div>

);