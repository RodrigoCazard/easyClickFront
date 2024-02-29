import React from 'react';

import rightImage from '../../../public/assets/imgs/Banners/furniture-home-banner-04.jpg'
import leftImage from '../../../public/assets/imgs/Banners/furniture-home-banner-05.jpg'


export const TestBanner = () => {
      return (
            <div className="flex w-full h-[600px]">

                  <div className="flex-1 flex items-center justify-start bg-gray-300 p-10" style={{ backgroundImage: `url(${leftImage})`, backgroundSize: 'cover' }}>
                        <div className="text-start">
                              <p className="text-base px-8 mb-4 text-white">Nueva colección</p>
                              <p className="text-4xl font-bold px-8 mb-6 text-white">Colección de ejemplo</p>
                              <a className="text-white text-sm uppercase px-8 py-1 relative group">
                                    Más detalles
                                    <span className="absolute h-[2px] left-1/2 transform -translate-x-1/2 bottom-0 h-1 bg-white w-1/3 transition-all duration-300 group-hover:w-[67%] opacity-80 group-hover:opacity-100" />
                              </a>
                        </div>
                  </div>

                  <div className="flex-1 flex items-center justify-start bg-gray-300 p-10" style={{ backgroundImage: `url(${rightImage})`, backgroundSize: 'cover' }}>
                        <div className="text-start">
                              <p className="text-base px-8 mb-4 text-white">Nueva colección</p>
                              <p className="text-4xl font-bold px-8 mb-6 text-white">Colección de ejemplo</p>
                              <a className="text-white text-sm uppercase px-8 py-1 relative group">
                                    Más detalles
                                    <span className="absolute h-[2px] left-1/2 transform -translate-x-1/2 bottom-0 h-1 bg-white w-1/3 transition-all duration-300 group-hover:w-[67%] opacity-80 group-hover:opacity-100" />
                              </a>
                        </div>
                  </div>
            </div>
      );
};