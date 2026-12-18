import { copyFileSync, writeFileSync } from "node:fs";
copyFileSync("src/kit/index.d.ts", "lib/index.d.ts");
writeFileSync("lib/styles.d.ts", "export {};\n");
copyFileSync("src/kit/icon-names.d.ts", "lib/icon-names.d.ts");
copyFileSync("public/icon-licenses.txt", "lib/icon-licenses.txt");
for (const family of [
  "bricolage-grotesque",
  "dm-sans",
  "instrument-sans",
  "inter",
  "manrope",
  "source-serif-4",
]) {
  copyFileSync(
    "node_modules/@fontsource-variable/" + family + "/LICENSE",
    "lib/" + family + "-LICENSE.txt",
  );
}
