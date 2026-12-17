import tailwind from "@tailwindcss/vite";
export default ({ mode }) => {
  const pkg = mode === "package";
  // Both site builds run entirely in the browser. The package has one client
  // boundary on the bundle itself, verified after each build.
  const onLog = (level, log, forward) => {
    if (
      log.code === "MODULE_LEVEL_DIRECTIVE" &&
      log.message.includes("use client") &&
      (log.message.includes("src/kit/") ||
        log.message.includes("node_modules/@iconify/react/"))
    )
      return;
    forward(level, log);
  };
  const config = {
    base: "./",
    plugins: [tailwind()],
    build: { rolldownOptions: { onLog } },
  };
  if (!pkg && mode !== "browser") return config;
  return {
    ...config,
    publicDir: false,
    build: {
      outDir: pkg ? "lib" : "dist/kit",
      cssCodeSplit: false,
      rolldownOptions: {
        onLog,
        input: pkg ? "src/kit/package.js" : "src/kit/browser.js",
        preserveEntrySignatures: "strict",
        external: pkg ? [/^react(?:-dom)?(?:\/|$)/] : [],
        output: {
          ...(pkg && { banner: '"use client";' }),
          entryFileNames: pkg ? "index.js" : "forma.js",
          assetFileNames: (asset) =>
            asset.names.some((name) => name.endsWith(".css"))
              ? pkg
                ? "styles.css"
                : "forma.css"
              : "assets/[name]-[hash][extname]",
        },
      },
    },
  };
};
