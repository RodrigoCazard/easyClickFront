import React from "react";

import Img from "../../../../public/assets/imgs/pexels-fauxels-3183150.jpg";
import { Grid } from "@mui/material";
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
} from "@material-tailwind/react";

function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`${
        id === open ? "rotate-180" : ""
      } h-5 w-5 transition-transform`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

const MoreInfo = () => {
  const [open, setOpen] = React.useState(0);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <Grid container spacing={8}>
      <Grid item xs={12} sm={12} md={6}>
        <h2 className="text-black text-3xl">Get in touch</h2>
        <p className="text-greyLetter text-base mt-2">
          Our dedicated customer services team is ready to answer any enquiries
          you may have. Whether its about our services, products, or something
          else – we are here to help.
        </p>
      </Grid>
      <Grid item xs={12} sm={12} md={6}>
        <Accordion
          className="border-y border-black py-2 "
          open={open === 1}
          icon={<Icon id={1} open={open} />}
        >
          <AccordionHeader
            onClick={() => handleOpen(1)}
            className="text-black hover:text-brown border-b-0"
          >
            What is Material Tailwind?
          </AccordionHeader>
          <AccordionBody>
            We&apos;re not always in the position that we want to be at.
            We&apos;re constantly growing. We&apos;re constantly making
            mistakes. We&apos;re constantly trying to express ourselves and
            actualize our dreams.
          </AccordionBody>
        </Accordion>
        <Accordion
          className="border-b  border-black py-2"
          open={open === 2}
          icon={<Icon id={2} open={open} />}
        >
          <AccordionHeader
            className=" text-black hover:text-brown border-b-0"
            onClick={() => handleOpen(2)}
          >
            How to use Material Tailwind?
          </AccordionHeader>
          <AccordionBody>
            We&apos;re not always in the position that we want to be at.
            We&apos;re constantly growing. We&apos;re constantly making
            mistakes. We&apos;re constantly trying to express ourselves and
            actualize our dreams.
          </AccordionBody>
        </Accordion>
        <Accordion
          className="border-b border-black py-2"
          open={open === 3}
          icon={<Icon id={3} open={open} />}
        >
          <AccordionHeader
            className="text-black hover:text-brown border-b-0"
            onClick={() => handleOpen(3)}
          >
            What can I do with Material Tailwind?
          </AccordionHeader>
          <AccordionBody>
            We&apos;re not always in the position that we want to be at.
            We&apos;re constantly growing. We&apos;re constantly making
            mistakes. We&apos;re constantly trying to express ourselves and
            actualize our dreams.
          </AccordionBody>
        </Accordion>
      </Grid>
    </Grid>
  );
};

export default MoreInfo;
