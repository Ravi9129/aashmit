/**
 * Makes a photo small enough to save, as a data address. Rejects a file that is no picture.
 * WebP keeps a transparent background, JPEG does not.
 */
export async function resizeImage(
  file: Blob,
  longestSide = 480,
  type: 'image/jpeg' | 'image/webp' = 'image/jpeg',
): Promise<string> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(longestSide / Math.max(picture.width, picture.height), 1);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(Math.round(picture.width * scale), 1);
  canvas.height = Math.max(Math.round(picture.height * scale), 1);
  canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL(type, type === 'image/webp' ? 0.9 : 0.75);
}
