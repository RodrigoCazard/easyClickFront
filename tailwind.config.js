import withMT from "@material-tailwind/react/utils/withMT";

const config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      greenBackground: "#9fb6a9",
      green: "#668475",
      brown: "#935a29",
      brownHover: "#d8ab7a",
      brownLetter: "#935a29",
      greyLetter: "#777777",
      greyBackground: "rgb(226, 219, 215)",
      greyHover: "#efebe5",
      orange: "#f06023",
      white: "white",
      black: "black",
      proRed: "#ee8379",
      greySection: "#f2f4f3",
    },
    container: {
      padding: {
        DEFAULT: "0rem",
        sm: "0rem",
        lg: "0rem",
        xl: "3rem",
        "2xl": "10rem",
      },
    },
    extend: {},
  },
  plugins: [],
};

export default withMT(config);
