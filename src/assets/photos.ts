import type { ImageMetadata } from "astro";
const mods = import.meta.glob<{ default: ImageMetadata }>("./photos/*.jpg", { eager: true });
export const photo = (name: string): ImageMetadata => {
  const m = mods[`./photos/${name}.jpg`];
  if (!m) throw new Error(`photo ${name} missing`);
  return m.default;
};
