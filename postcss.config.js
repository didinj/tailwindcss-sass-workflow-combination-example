import postcssScss from "postcss-scss";

export default {
  parser: postcssScss,
  plugins: {
    "@tailwindcss/postcss": {}
  }
};
