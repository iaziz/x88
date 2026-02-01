"use strict";

module.exports = {
  entry: {
    main: "./script.js",
  },
  output: {
    filename: "bundle.js",
    path: "./dist",
  },
  builtins: {
    html: [{ template: "./index.html" }],
  },
};
