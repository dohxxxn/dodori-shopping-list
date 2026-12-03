import { ImageResponse } from "next/og";
import { iconDataUrl } from "./icon-art";

export function generateImageMetadata() {
  return [
    { id: "32", size: { width: 32, height: 32 }, contentType: "image/png" },
    { id: "192", size: { width: 192, height: 192 }, contentType: "image/png" },
    { id: "512", size: { width: 512, height: 512 }, contentType: "image/png" },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const s = Number(await id);
  return new ImageResponse(
     
    <img src={iconDataUrl} width={s} height={s} alt="" />,
    { width: s, height: s },
  );
}
