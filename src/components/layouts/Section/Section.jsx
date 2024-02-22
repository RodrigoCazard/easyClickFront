import React, { Children } from "react";

const Section = ({ title, backgroundColor, content }) => {
  return (
    <section className={`bg-${backgroundColor} py-14 `}>
      <h2 className="text-center text-3xl uppercase font-bold ">{title}</h2>
      {content}
    </section>
  );
};

export default Section;
