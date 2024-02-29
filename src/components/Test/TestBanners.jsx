import React from 'react';

import rightImage from '../../../public/assets/imgs/Banners/furniture-home-banner-04.jpg';
import leftImage from '../../../public/assets/imgs/Banners/furniture-home-banner-05.jpg';

export const TestBanner = () => {
      return (
            <div className="flex flex-col md:flex-row w-full h-auto lg:h-[600px]">

                  <div className="md:flex-1 flex items-center justify-start p-10" style={{ backgroundImage: `url(${leftImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                        <div className="text-start">
                              <p className="text-base mb-4 text-white">Nueva colección</p>
                              <p className="text-4xl font-bold mb-6 text-white">Colección de ejemplo</p>
                              <a href="#more-details" className="text-white text-sm uppercase py-1 relative group">
                                    Más detalles
                                    <span className="absolute h-[2px] left-1/2 transform -translate-x-1/2 bottom-0 bg-white w-0 transition-all duration-300 group-hover:w-full opacity-80 group-hover:opacity-100" />
                              </a>
                        </div>
                  </div>

                  <div className="md:flex-1 flex items-center justify-start p-10" style={{ backgroundImage: `url(${rightImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                        <div className="text-start">
                              <p className="text-base mb-4 text-white">Nueva colección</p>
                              <p className="text-4xl font-bold mb-6 text-white">Colección de ejemplo</p>
                              <a href="#more-details" className="text-white text-sm uppercase py-1 relative group">
                                    Más detalles
                                    <span className="absolute h-[2px] left-1/2 transform -translate-x-1/2 bottom-0 bg-white w-0 transition-all duration-300 group-hover:w-full opacity-80 group-hover:opacity-100" />
                              </a>
                        </div>
                  </div>

            </div>
      );
};