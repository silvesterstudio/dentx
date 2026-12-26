// Cloudflare's static hosting has no /_next/image resizer, so
// scripts/cf-images.mjs makes every size at build time and this points to them.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `/_img${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
