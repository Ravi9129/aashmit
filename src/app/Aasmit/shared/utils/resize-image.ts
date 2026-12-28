/** Makes a photo small enough to save, as a JPEG data address. Rejects a file that is no picture. */
export async function resizeImage(file: Blob, longestSide = 480): Promise<string> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(longestSide / Math.max(picture.width, picture.height), 1);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(Math.round(picture.width * scale), 1);
  canvas.height = Math.max(Math.round(picture.height * scale), 1);
  canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL('image/jpeg', 0.75);
}
