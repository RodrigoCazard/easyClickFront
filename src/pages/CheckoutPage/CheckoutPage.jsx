import React from "react";

import Footer from "../../components/layouts/Footer/Footer";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Section from "../../components/layouts/Section/Section";
import { CartSection } from "./CartSection";

export const CheckoutPage = () => {
  return (
    <>
      <Navbar variant></Navbar>
      <Section content={<CartSection></CartSection>}> </Section>
      <Footer />
    </>
  );
};
