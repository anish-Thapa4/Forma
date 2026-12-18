export const accents = {
  purple: "#c4b5fd",
  blue: "#2563eb",
  green: "#22c55e",
  orange: "#f97316",
  red: "#dc2626",
  mono: "var(--ink)",
};
export const fonts = [
  "Instrument Sans",
  "Bricolage Grotesque",
  "Manrope",
  "Source Serif 4",
  "DM Sans",
  "Inter",
];
export const options = {
  mode: ["system", "light", "dark"],
  design: ["Classic", "Frosted", "Brutalism", "Terrace", "Gazette"],
  accent: Object.keys(accents),
  headingFont: fonts,
  bodyFont: fonts,
  still: [false, true],
};
export const defaults = {
  mode: "system",
  design: "Classic",
  accent: "purple",
  headingFont: fonts[1],
  bodyFont: fonts[0],
  still: false,
};
export function pack(appearance) {
  return JSON.stringify(
    { type: "forma.appearance", version: 1, appearance },
    null,
    2,
  );
}
export function parse(raw) {
  const { type, version, appearance } = JSON.parse(raw);
  if (
    type !== "forma.appearance" ||
    version !== 1 ||
    !appearance ||
    Object.keys(appearance).length !== 6 ||
    Object.entries(options).some(([k, list]) => !list.includes(appearance[k]))
  )
    throw Error("Invalid appearance");
  return appearance;
}
export function load(key) {
  try {
    return parse(localStorage.getItem(key));
  } catch {
    return defaults;
  }
}
// Relative luminance in linear sRGB, including the actual near-black text color.
function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const channel = parseInt(pair, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function accentInk(fill) {
  if (fill === accents.mono) return "var(--surface)";
  const background = luminance(fill) + 0.05;
  const contrast = (text) => {
    const foreground = luminance(text) + 0.05;
    return Math.max(foreground, background) / Math.min(foreground, background);
  };
  const dark = "#09090b";
  return contrast("#ffffff") > contrast(dark) ? "#ffffff" : dark;
}

export function apply(a) {
  const root = document.documentElement;
  Object.assign(root.dataset, {
    design: a.design,
    mode: a.mode,
    still: a.still,
    effectiveMode:
      a.mode === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : a.mode,
  });
  for (const role of ["heading", "body"])
    root.style.setProperty(
      "--" + role + "-face",
      '"' + a[role + "Font"] + ' Variable"',
    );
  const fill = accents[a.accent] ?? accents.purple;
  root.style.setProperty("--accent", fill);
  root.style.setProperty("--accent-ink", accentInk(fill));
  root.style.setProperty(
    "--accent-thumb",
    fill === accents.purple ? "#ffffff" : "var(--accent-ink)",
  );
}
