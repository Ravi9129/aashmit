type Rgb = [number, number, number];

function toRgb(hex: string): Rgb {
  return [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)) as Rgb;
}

/** Mixes two hex colours. `share` is the part of the second one, from 0 to 1. */
export function mix(hex: string, other: string, share: number): string {
  const second = toRgb(other);
  const mixed = toRgb(hex).map((value, index) =>
    Math.round(value * (1 - share) + second[index] * share),
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

function luminance(hex: string): number {
  const [red, green, blue] = toRgb(hex).map((value) => {
    const part = value / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

/** Contrast by the WCAG rules, from 1 to 21. Normal text needs 4.5. */
export function contrast(hex: string, other: string): number {
  const [light, dark] = [luminance(hex), luminance(other)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}
