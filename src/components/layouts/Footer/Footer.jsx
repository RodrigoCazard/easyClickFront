import React from "react";

const Footer = () => {
  return (
    <div>
      <div className="border-black border-y-2 py-10 bg-brown/[0.1]">
        <div className="container mx-auto">
          <div className="text-center w-full ">
            <h2 className="lg:text-5xl text-3xl mb-2 ">Newsletter</h2>
            <p className="text-base mb-7">
              ¡Suscribite y recibí todas nuestras novedades!
            </p>
            <input
              type="text"
              className="h-max mb-10 rounded-lg px-5 py-3  border-black border w-full"
            />
            <div className="flex lg:gap-20 gap-5 flex-wrap  w-full justify-center">
              <div className="w-14 h-14 rounded-full bg-proRed"></div>
              <div className="w-14 h-14 rounded-full bg-proRed"></div>
              <div className="w-14 h-14 rounded-full bg-proRed"></div>
              <div className="w-14 h-14 rounded-full bg-proRed"></div>
              <div className="w-14 h-14 rounded-full bg-proRed"></div>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 grid-cols-2 gap-5 text-center mt-10 font-sans ">
            <div className="">
              <h4 className="text-xl mb-2 font-bold">Categorias</h4>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
            </div>
            <div>
              <h4 className="text-xl mb-2 font-bold">Compras</h4>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
            </div>
            <div>
              <h4 className="text-xl mb-2 font-bold">Mi cuenta</h4>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
              <p>Lorem ipsum </p>
            </div>
          </div>
        </div>
      </div>
      <div className="py-2 px-4 flex justify-between bg-black text-white">
        <h4>Derechos reservados</h4>
        <h4>
          Desarollado por <span className="font-bold"> Exhibirte</span>
        </h4>
      </div>
    </div>
  );
};

export default Footer;
