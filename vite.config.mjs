import tailwind from "@tailwindcss/vite";
export default ({ mode }) => ({
  base: "./",
  plugins: [tailwind()],
  ...(mode === "browser" && {
    publicDir: false,
    build: {
      outDir: "dist/kit",
      cssCodeSplit: false,
      rolldownOptions: {
        input: "src/kit/browser.js",
        preserveEntrySignatures: "strict",
        output: {
          entryFileNames: "forma.js",
          assetFileNames: (asset) =>
            asset.names.some((name) => name.endsWith(".css"))
              ? "forma.css"
              : "assets/[name]-[hash][extname]",
        },
      },
    },
  }),
});
