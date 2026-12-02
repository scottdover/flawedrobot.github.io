import { readFileSync } from "node:fs";

export default {
  layout: "post.njk",
  tags: "posts",
  permalink: "{{ page.filePathStem }}/index.html",
  eleventyComputed: {
    title: (data) => {
      const heading = readFileSync(data.page.inputPath, "utf8").match(
        /^#\s+(.+)$/m,
      );
      return heading ? heading[1].trim() : data.page.fileSlug;
    },
  },
};
