import React, { Children } from "react";

const Section = ({ title, backgroundColor, content }) => {
  return (
    <section className={`bg-${backgroundColor}  `}>
      <h2 className="text-center text-3xl uppercase font-bold mb-10">
        {title}
      </h2>
      {content}
    </section>
  );
};

export default Section;
