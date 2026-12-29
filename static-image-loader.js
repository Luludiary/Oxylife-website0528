import variants from "./static-image-variants.json";

export default function staticImageLoader({ src, width }) {
  const availableWidths = variants[src];
  if (!availableWidths) return src;

  const variantWidth = availableWidths.find(candidate => candidate >= width) ?? availableWidths.at(-1);
  return "/image-variants/" + variantWidth + "/" + src.slice("/images/".length) + ".webp";
}
