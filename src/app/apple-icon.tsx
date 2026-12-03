import { ImageResponse } from "next/og";
import { iconDataUrl } from "./icon-art";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
   
  return new ImageResponse(<img src={iconDataUrl} width={180} height={180} alt="" />, size);
}
