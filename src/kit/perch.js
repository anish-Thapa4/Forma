export function configurePerch({ intensity = 50 } = {}) {
  const amount = Number.isFinite(intensity)
    ? Math.max(0, Math.min(100, intensity)) / 100
    : 0.5;
  const style = document.documentElement.style;
  style.setProperty("--perch-press", String(1 - amount * 0.08));
  style.setProperty("--perch-stretch", String(1 + amount * 0.4));
}
