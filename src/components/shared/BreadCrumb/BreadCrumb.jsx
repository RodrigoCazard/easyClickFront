import React from 'react';

const BreadCrumb = () => {
  const backgroundImageUrl = 'https://via.placeholder.com/1920x1031';

  return (
    <section
      className="relative flex items-center justify-center h-screen bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
      <div className="container mx-auto px-4 z-10">
        <div className="flex justify-center">
          <div className="max-w-xl">
            <div className="flex flex-col items-center relative">
              <div className="text-center mt-auto">
                <span className="text-white opacity-60 block text-base mb-2">
                  Unlimited power and customization possibilities
                </span>
                <h1 className="text-white text-3xl font-semibold mb-4">
                  Parallax background
                </h1>
              </div>
              <div className="text-center mt-auto">
                <nav aria-label="breadcrumb">
                  <ol className="flex justify-center space-x-2">
                    <li>
                      <a href="index.html" className="text-gray-300 hover:text-white">
                        Home
                      </a>
                    </li>
                    <span className="text-gray-500">/</span>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white">
                        Pages
                      </a>
                    </li>
                    <span className="text-gray-500">/</span>
                    <li className="text-gray-500" aria-current="page">
                      Breadcrumbs
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreadCrumb;