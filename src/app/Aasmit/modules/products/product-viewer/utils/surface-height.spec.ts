import { CLOTH_SURFACE, METAL_SURFACE, surfaceHeight } from './surface-height';

describe('surfaceHeight', () => {
  /** A filled square of 20 points in a picture of 30. */
  const size = 30;
  const opacity = Array.from({ length: size * size }, (_, index) => {
    const [x, y] = [index % size, Math.floor(index / size)];
    return x >= 5 && x < 25 && y >= 5 && y < 25 ? 255 : 0;
  });
  const at = (heights: Float32Array, x: number, y: number) => heights[y * size + x];

  it('is flat outside and at the edge, and highest in the middle', () => {
    const heights = surfaceHeight(opacity, size, size, { ...CLOTH_SURFACE, folds: 0 });
    expect(at(heights, 1, 1)).toBe(0);
    expect(at(heights, 5, 15)).toBeLessThan(6);
    expect(at(heights, 15, 15)).toBeGreaterThan(at(heights, 8, 15));
  });

  it('keeps rising towards the middle of a stone', () => {
    const heights = surfaceHeight(opacity, size, size, METAL_SURFACE);
    expect(at(heights, 15, 15)).toBeGreaterThan(METAL_SURFACE.depth);
  });
});
