import { Asset, requestPermissionsAsync } from "expo-media-library";
import { captureRef } from "react-native-view-shot";
import type { ViewRef } from "./types";

export type SaveResult = "saved" | "no-permission";

/** Takes a picture of the view and saves it to the photo library (iOS and Android). */
export async function saveImage(view: ViewRef): Promise<SaveResult> {
  const permission = await requestPermissionsAsync(true);
  if (!permission.granted) return "no-permission";
  const uri = await captureRef(view, { format: "png", quality: 1 });
  // saveToLibraryAsync was removed in SDK 58 (it now throws): Asset.create replaces it.
  await Asset.create(uri);
  return "saved";
}
