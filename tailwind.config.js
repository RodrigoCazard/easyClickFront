import withMT from "@material-tailwind/react/utils/withMT";

const config = {
  content: [
    "./index.html",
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
      green: "#446b24",
      brown: "#bf7940",
      brownHover: "#d8ab7a",
      brownLetter: "#935a29",
      greyLetter: "#777777",
      greyBackground: "rgb(226, 219, 215)",
      greyHover: "#efebe5",
      orange: "#f06023",
      white: "white",
      black: "#232b2b",
      blackLetter: "black",
      proRed: "#ee8379",
      greySection: "#f2f4f3",
      secondary: "#446b24",
      accent: "#36872c",
      primaryDark: "#2c1b0f",
      test: "#f3e4db",
      testBackground: "rgb(250, 240, 230);",
      blue: "#84b6f4",
      yellow: "#ffff6a",
    },
    container: {
      padding: {
        DEFAULT: "0rem",
        sm: "0rem",
        lg: "0rem",
        xl: "4rem",
        "2xl": "4rem",
      },
    },
    extend: {
      fontFamily: {
        octarineBold: ["OctarineBold", "sans-serif"],
        octarineBoldOblique: ["OctarineBoldOblique", "sans-serif"],
        octarineLight: ["OctarineLight", "sans-serif"],
        publicPlayRegular: ["PublicPlayRegular", "sans-serif"],
        notoRegular: ["NotoRegular", "sans-serif"],
        notoBold: ["NotoBold", "sans-serif"],
        notoSemiBold: ["NotoSemiBold", "sans-serif"],
        notoMedium: ["NotoMedium", "sans-serif"],
        notoThin: ["NotoThin", "sans-serif"],
        baskervilleRegular: ["BaskervilleRegular", "sans-serif"],
        baskervilleBold: ["BaskervilleBold", "sans-serif"],
        baskervilleItalic: ["BaskervilleItalic", "sans-serif"],
        bubbleGum: ["BubbleGum", "sans-serif"],
      },
    },
  },

  fontSize: {},
  plugins: [],
};

export default withMT(config);
