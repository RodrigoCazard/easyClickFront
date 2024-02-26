import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';

const ActionNavbar = () => {
      return (
            <div className="flex justify-end items-center space-x-4 mr-4">
                  <button className="flex items-center space-x-2">
                        <SearchIcon />
                        <span>Buscar</span>
                  </button>
                  <div className="border-r border-gray-300" />

                  <button className="flex items-center space-x-2">
                        <ShoppingCartIcon />
                        <span>Carrito</span>
                  </button>
                  <div className="border-r border-gray-300" />

                  <button className="flex items-center space-x-2">
                        <PersonIcon />
                        <span>Ingresar</span>
                  </button>
            </div>
      );
};

export default ActionNavbar;