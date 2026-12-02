export default function (eleventyConfig) {
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
}
