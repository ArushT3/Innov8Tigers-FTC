// Tailwind setup for index.html. Rebuild after adding or changing classes:
//   npx tailwindcss@3.4.17 -i tailwind.input.css -o tailwind.css --minify
module.exports = {
  content: ["./index.html"],
  // index.html also has its own <style> block; this lets a utility class win over it
  important: true,
  // the site has its own base styles, so Tailwind's reset stays off
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        tiger: "#ff7a00",
        grape: "#9e44f7",
        "grape-soft": "#b06dfc",
        "grape-deep": "#2d173c",
        cyan: "#6be0ee",
        lime: "#97c44e",
        line: "#2b2b2b",
        accent: "var(--accent)",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "Consolas", "monospace"],
      },
      borderRadius: { card: "14px" },
    },
  },
};
