import domtoimage from "dom-to-image";
import { PHOTO_SIZE } from "../constants/theme";
import type { ViewRef } from "./types";

export type SaveResult = "saved" | "no-permission";

/** On the web, the view is a DOM node: render it to a JPEG and download it. */
export async function saveImage(view: ViewRef): Promise<SaveResult> {
  const node = view.current as unknown as Node | null;
  if (!node) throw new Error("Nothing to save");
  const dataUrl = await domtoimage.toJpeg(node, { quality: 0.95, ...PHOTO_SIZE });
  const link = document.createElement("a");
  link.download = "sticker-smash.jpeg";
  link.href = dataUrl;
  link.click();
  return "saved";
}
