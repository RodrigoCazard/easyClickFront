import React, { Children } from "react";

import { useEffect } from "react";

const Section = ({
  title,
  subtitle,
  backgroundColor,
  content,
  large,
  titleLeft,
}) => {
  return (
    <>
      {large ? (
        <section className="py-16 md:py-28 px-7 ">
          <div className="text-center mb-20">
            <p className="text-xl uppercase text-brownHover pb-1">{title}</p>
            <p className="text-4xl font-bold pb-2">{subtitle}</p>
          </div>
          {content}
        </section>
      ) : (
        <div className={`bg-${backgroundColor}/[0.1]`}>
          <section
            className="mx-auto container py-16 md:py-28 lg:px-0 px-5 "
            data-aos="fade-up"
          >
            {title && (
              <div className="text-center mb-20">
                <p className="text-xl uppercase text-brownHover pb-1 ">
                  {title}
                </p>
                <p className="text-4xl font-bold pb-2 ">{subtitle}</p>
              </div>
            )}

            {content}
          </section>
        </div>
      )}
    </>
  );
};

export default Section;
