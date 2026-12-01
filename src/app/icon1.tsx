import { ImageResponse } from "next/og";
import { FaviconImage } from "@/lib/brand-image";

// 192x192 PNG favicon (a multiple of 48px), which Google Search prefers over the 48px .ico.
// Next.js emits <link rel="icon" href="/icon1?..." type="image/png" sizes="192x192">.
export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<FaviconImage size={size.width} />, size);
}
