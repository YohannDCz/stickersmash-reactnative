import { Asset, requestPermissionsAsync } from "expo-media-library";
import { captureRef } from "react-native-view-shot";
import { saveImage } from "@/lib/saveImage";

jest.mock("expo-media-library", () => ({
  requestPermissionsAsync: jest.fn(),
  Asset: { create: jest.fn() },
}));
jest.mock("react-native-view-shot", () => ({ captureRef: jest.fn() }));

const ref = { current: {} } as never;

test("does not capture anything without permission", async () => {
  (requestPermissionsAsync as jest.Mock).mockResolvedValue({ granted: false });
  await expect(saveImage(ref)).resolves.toBe("no-permission");
  expect(captureRef).not.toHaveBeenCalled();
});

test("captures the view as a PNG and adds it to the library", async () => {
  (requestPermissionsAsync as jest.Mock).mockResolvedValue({ granted: true });
  (captureRef as jest.Mock).mockResolvedValue("file:///shot.png");
  await expect(saveImage(ref)).resolves.toBe("saved");
  expect(captureRef).toHaveBeenCalledWith(ref, { format: "png", quality: 1 });
  expect(Asset.create).toHaveBeenCalledWith("file:///shot.png");
});
