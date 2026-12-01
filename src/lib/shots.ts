// Mencari screenshot di src/assets/screenshots/<slug>/<nama>.(png|jpg|jpeg|webp)
const all = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/screenshots/**/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

export function findShot(slug: string, name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const hit = Object.entries(all).find(([path]) => {
    const parts = path.split('/');
    const file = parts.pop()!.replace(/\.\w+$/, '');
    return parts.pop() === slug && file === name;
  });
  return hit?.[1].default;
}
