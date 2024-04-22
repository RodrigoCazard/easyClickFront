import React, { useEffect, useState } from "react";

import { motion } from "framer-motion";

import Section from "../../components/layouts/Section/Section";
import Footer from "../../components/layouts/Footer/Footer";
import ResetPassword from "./ResetPassword";
import ResetEmail from "./ResetEmail";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import { useParams } from "react-router-dom";

export const ResetPasswordPage = () => {
  const [isPassword, setIsPassword] = useState(true);

  const { key } = useParams("key");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar></Navbar>

      <Section content={<ResetPassword keyId={key} />}></Section>

      <Footer />
    </motion.div>
  );
};
