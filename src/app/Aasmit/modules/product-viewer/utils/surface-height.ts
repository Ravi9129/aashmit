/** How a flat outline is filled out into a solid shape. */
export interface SurfaceShape {
  /** Distance from the outline at which the shape reaches its full depth. */
  edge: number;
  depth: number;
  /** Extra height for every step further inside, for stones. */
  rise: number;
  /** How often the heights are evened out, so the light has no steps. */
  smoothing: number;
  /** Height of the folds in cloth. */
  folds: number;
}

export const CLOTH_SURFACE: SurfaceShape = {
  edge: 24,
  depth: 21,
  rise: 0,
  smoothing: 6,
  folds: 0.9,
};
export const METAL_SURFACE: SurfaceShape = {
  edge: 5.5,
  depth: 5.5,
  rise: 0.45,
  smoothing: 2,
  folds: 0,
};

/**
 * Height of every point of an outline: round at the edge and full in the middle.
 * `opacity` has one value from 0 to 255 for each point, row by row.
 */
export function surfaceHeight(
  opacity: ArrayLike<number>,
  width: number,
  height: number,
  shape: SurfaceShape,
): Float32Array {
  let distance = distanceToEdge(opacity, width, height);
  for (let round = 0; round < shape.smoothing; round++) distance = smooth(distance, width, height);
  return distance.map((value, index) => {
    const inside = Math.max(value - 1.2, 0);
    const slope = 1 - Math.min(inside / shape.edge, 1);
    const round = Math.sqrt(1 - slope * slope);
    const x = index % width;
    const y = Math.floor(index / width);
    const fold = Math.sin(x * 0.17 + Math.sin(y * 0.045) * 2.4) * Math.sin(y * 0.05 + 1);
    return (
      shape.depth * round +
      shape.rise * Math.max(inside - shape.edge, 0) +
      shape.folds * fold * round
    );
  });
}

/** Steps to the nearest empty point, found in two sweeps over the picture. */
function distanceToEdge(opacity: ArrayLike<number>, width: number, height: number): Float32Array {
  const distance = Float32Array.from({ length: width * height }, (_, index) =>
    opacity[index] > 127 ? 1e4 : 0,
  );
  const at = (x: number, y: number) =>
    x < 0 || y < 0 || x >= width || y >= height ? 0 : distance[y * width + x];
  const sweep = (x: number, y: number, step: 1 | -1) => {
    const index = y * width + x;
    distance[index] = Math.min(
      distance[index],
      at(x - step, y) + 1,
      at(x, y - step) + 1,
      at(x - step, y - step) + Math.SQRT2,
      at(x + step, y - step) + Math.SQRT2,
    );
  };
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) sweep(x, y, 1);
  for (let y = height - 1; y >= 0; y--) for (let x = width - 1; x >= 0; x--) sweep(x, y, -1);
  return distance;
}

function smooth(values: Float32Array, width: number, height: number): Float32Array {
  const result = values.slice();
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let sum = 0;
      for (let row = -1; row <= 1; row++) {
        for (let column = -1; column <= 1; column++) {
          sum += values[(y + row) * width + x + column];
        }
      }
      result[y * width + x] = sum / 9;
    }
  }
  return result;
}
