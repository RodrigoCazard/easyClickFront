import React, { Children } from "react";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Section = ({ title, backgroundColor, content, large, titleLeft }) => {
  useEffect(() => {
    AOS.init({ once: true, offset: 400 });
  }, []);

  return (
    <>
      {large ? (
        <section className="py-16 md:py-28 px-0 " data-aos="fade-up">
          <h2
            className={` ${
              !titleLeft ? "text-center" : "text-start"
            } text-3xl uppercase font-bold `}
          >
            {title}
          </h2>
          {content}
        </section>
      ) : (
        <div className={`bg-${backgroundColor}/[0.1]`}>
          <section
            className="mx-auto container py-16 md:py-28 lg:px-0 px-5 "
            data-aos="fade-up"
          >
            <h2 className="text-center text-3xl uppercase font-bold ">
              {title}
            </h2>
            {content}
          </section>
        </div>
      )}
    </>
  );
};

export default Section;
