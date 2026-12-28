import { ARTWORK_SHAPES } from '@modules/products/components/product-artwork/product-artwork.shapes';
import { ArtworkKind, ProductArtwork } from '@shared/models/product.model';

/** Size of the drawings, as in the viewBox of ProductArtwork. */
export const ARTWORK_WIDTH = 200;
export const ARTWORK_HEIGHT = 220;

const JEWELLERY_KINDS: readonly ArtworkKind[] = ['necklace', 'earrings', 'ring', 'bangles'];

export const isJewellery = (kind: ArtworkKind): boolean => JEWELLERY_KINDS.includes(kind);

const FILL_OVERLAYS: Record<string, string> = {
  shade: 'rgb(0 0 0 / 0.07)',
  deep: 'rgb(0 0 0 / 0.45)',
  light: 'rgb(255 255 255 / 0.28)',
};
const LINE_WIDTHS: Record<string, number> = { line: 3, band: 11, seam: 1.2, detail: 3, beads: 6 };

/** Draws a product on a canvas, so it can be wrapped around a 3D shape. */
export function paintArtwork(
  context: CanvasRenderingContext2D,
  artwork: ProductArtwork,
  side: 'front' | 'back',
): void {
  const { width, height } = context.canvas;
  context.clearRect(0, 0, width, height);
  context.save();
  context.scale(width / ARTWORK_WIDTH, height / ARTWORK_HEIGHT);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  for (const { tone, path, mirror } of ARTWORK_SHAPES[artwork.kind]) {
    paintShape(context, artwork, tone, path);
    if (mirror) {
      context.save();
      context.transform(-1, 0, 0, 1, ARTWORK_WIDTH, 0);
      paintShape(context, artwork, tone, path);
      context.restore();
    }
  }
  if (side === 'back' && !isJewellery(artwork.kind)) {
    // The back of clothing is plain cloth with the same outline.
    context.globalCompositeOperation = 'source-in';
    context.fillStyle = artwork.color;
    context.fillRect(0, 0, ARTWORK_WIDTH, ARTWORK_HEIGHT);
  }
  context.restore();
}

function paintShape(
  context: CanvasRenderingContext2D,
  { color, trim }: ProductArtwork,
  tone: string,
  path: string,
): void {
  const shape = new Path2D(path);
  const lineWidth = LINE_WIDTHS[tone];
  if (lineWidth) {
    context.lineWidth = lineWidth;
    context.setLineDash(tone === 'beads' ? [0.1, 10] : []);
    context.strokeStyle =
      tone === 'seam' ? 'rgb(0 0 0 / 0.28)' : tone === 'detail' || tone === 'beads' ? trim : color;
    context.stroke(shape);
    return;
  }
  if (tone === 'deep') {
    context.fillStyle = color;
    context.fill(shape);
  }
  context.fillStyle = FILL_OVERLAYS[tone] ?? (tone === 'trim' ? trim : color);
  context.fill(shape);
}
