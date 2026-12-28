import { ProductArtwork } from '@shared/models/product.model';
import { ARTWORK_HEIGHT, ARTWORK_WIDTH, isJewellery, paintArtwork } from './paint-artwork';
import { CLOTH_SURFACE, METAL_SURFACE, surfaceHeight } from './surface-height';
import { FRAGMENT_SHADER, VERTEX_SHADER } from './surface-shaders';

/** Pixels of the pictures for each unit of the drawing. */
const PICTURE_SCALE = 4;

/** A product drawing filled out into a 3D shape that can be seen from every side. */
export class SpinScene {
  private pointCount = 0;
  private readonly pictures: WebGLTexture[];

  private constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly gl: WebGL2RenderingContext,
    private readonly program: WebGLProgram,
    private readonly artwork: ProductArtwork,
  ) {
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    gl.uniform1f(this.uniform('shine'), isJewellery(artwork.kind) ? 1 : 0);
    this.addSurface();
    this.pictures = [this.addPicture('front'), this.addPicture('back')];
  }

  /** `null` when the browser cannot draw in 3D. */
  static create(canvas: HTMLCanvasElement, artwork: ProductArtwork): SpinScene | null {
    const gl = canvas.getContext('webgl2', { antialias: true });
    const program = gl && createProgram(gl);
    return program ? new SpinScene(canvas, gl, program, artwork) : null;
  }

  /** `degrees` is 0 for the front and 180 for the back. */
  draw(degrees: number): void {
    const { canvas, gl } = this;
    const ratio = Math.min(devicePixelRatio, 2);
    const size = Math.round(Math.min(canvas.clientWidth, canvas.clientHeight) * ratio);
    if (canvas.width !== size) canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(this.uniform('angle'), (degrees * Math.PI) / 180);
    this.pictures.forEach((picture, index) => {
      gl.uniform1f(this.uniform('side'), index ? -1 : 1);
      gl.bindTexture(gl.TEXTURE_2D, picture);
      gl.drawElements(gl.TRIANGLES, this.pointCount, gl.UNSIGNED_INT, 0);
    });
  }

  destroy(): void {
    const { gl } = this;
    this.pictures.forEach((picture) => gl.deleteTexture(picture));
    gl.deleteProgram(this.program);
  }

  private uniform(name: string): WebGLUniformLocation | null {
    return this.gl.getUniformLocation(this.program, name);
  }

  private addPicture(side: 'front' | 'back'): WebGLTexture {
    const { gl } = this;
    const context = createContext(PICTURE_SCALE);
    paintArtwork(context, this.artwork, side);
    const picture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, picture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, context.canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    return picture;
  }

  /** One point for every unit of the drawing, joined by triangles where there is something to see. */
  private addSurface(): void {
    const { gl } = this;
    const [width, height] = [ARTWORK_WIDTH, ARTWORK_HEIGHT];
    const context = createContext(1);
    paintArtwork(context, this.artwork, 'front');
    const pixels = context.getImageData(0, 0, width, height).data;
    const opacity = Float32Array.from({ length: width * height }, (_, i) => pixels[i * 4 + 3]);
    const surface = isJewellery(this.artwork.kind) ? METAL_SURFACE : CLOTH_SURFACE;
    const heights = surfaceHeight(opacity, width, height, surface);

    const points = new Float32Array(width * height * 8);
    const corners: number[] = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = y * width + x;
        const left = heights[x ? index - 1 : index];
        const right = heights[x < width - 1 ? index + 1 : index];
        const above = heights[y ? index - width : index];
        const below = heights[y < height - 1 ? index + width : index];
        points.set(
          [
            x + 0.5 - width / 2,
            height / 2 - y - 0.5,
            heights[index],
            (left - right) / 2,
            (below - above) / 2,
            1,
            (x + 0.5) / width,
            (y + 0.5) / height,
          ],
          index * 8,
        );
        if (x === width - 1 || y === height - 1) continue;
        const square = [index, index + 1, index + width, index + width + 1];
        if (square.some((corner) => opacity[corner] > 0)) {
          corners.push(square[0], square[2], square[1], square[1], square[2], square[3]);
        }
      }
    }
    this.pointCount = corners.length;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(corners), gl.STATIC_DRAW);
    this.addAttribute('position', 3, 0);
    this.addAttribute('normal', 3, 3);
    this.addAttribute('uv', 2, 6);
  }

  private addAttribute(name: string, size: number, start: number): void {
    const { gl } = this;
    const location = gl.getAttribLocation(this.program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, start * 4);
  }
}

function createContext(scale: number): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas');
  canvas.width = ARTWORK_WIDTH * scale;
  canvas.height = ARTWORK_HEIGHT * scale;
  return canvas.getContext('2d')!;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}
