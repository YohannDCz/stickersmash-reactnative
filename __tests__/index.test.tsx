import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import * as ImagePicker from "expo-image-picker";
import Index from "@/app/(tabs)/index";
import { STICKERS } from "@/constants/stickers";
import { notify } from "@/lib/notify";
import { saveImage } from "@/lib/saveImage";

jest.mock("expo-image-picker", () => ({ launchImageLibraryAsync: jest.fn() }));
jest.mock("@/lib/saveImage", () => ({ saveImage: jest.fn() }));
jest.mock("@/lib/notify", () => ({ notify: jest.fn() }));
// The sticker's gestures run on Reanimated worklets, which need native code.
jest.mock("@/components/EmojiSticker", () => {
  const { View } = jest.requireActual("react-native");
  return function EmojiSticker() {
    return <View testID="sticker" />;
  };
});

const pick = ImagePicker.launchImageLibraryAsync as jest.Mock;
const save = saveImage as jest.Mock;

beforeEach(() => jest.clearAllMocks());

test("'Use this photo' keeps the placeholder and shows the editing options", async () => {
  await render(<Index />);
  await fireEvent.press(screen.getByText("Use this photo"));
  expect(await screen.findByText("Reset")).toBeOnTheScreen();
  expect(screen.getByText("Save")).toBeOnTheScreen();
});

test("choosing a photo shows it and the options", async () => {
  pick.mockResolvedValue({ canceled: false, assets: [{ uri: "file:///photo.jpg" }] });
  await render(<Index />);
  await fireEvent.press(screen.getByText("Choose a photo"));
  expect(await screen.findByText("Reset")).toBeOnTheScreen();
  expect(JSON.stringify(screen.getByTestId("photo-image").props.source)).toContain("file:///photo.jpg");
});

test("cancelling the picker tells the user and changes nothing", async () => {
  pick.mockResolvedValue({ canceled: true, assets: null });
  await render(<Index />);
  await fireEvent.press(screen.getByText("Choose a photo"));
  await waitFor(() => expect(notify).toHaveBeenCalledWith("You did not select any image."));
  expect(screen.queryByText("Reset")).toBeNull();
});

test("a sticker can be added, then reset removes it", async () => {
  await render(<Index />);
  await fireEvent.press(screen.getByText("Use this photo"));
  await fireEvent.press(await screen.findByLabelText("Add a sticker"));
  await fireEvent.press(await screen.findByLabelText("Sticker 2"));
  expect(await screen.findByTestId("sticker")).toBeOnTheScreen();

  await fireEvent.press(screen.getByText("Reset"));
  expect(screen.queryByTestId("sticker")).toBeNull();
  expect(screen.getByText("Choose a photo")).toBeOnTheScreen();
});

test("saving reports success, missing permission and errors", async () => {
  await render(<Index />);
  await fireEvent.press(screen.getByText("Use this photo"));
  const saveButton = await screen.findByText("Save");

  save.mockResolvedValueOnce("saved");
  await fireEvent.press(saveButton);
  await waitFor(() => expect(notify).toHaveBeenLastCalledWith("Saved!"));

  save.mockResolvedValueOnce("no-permission");
  await fireEvent.press(saveButton);
  await waitFor(() => expect(notify).toHaveBeenLastCalledWith("Allow access to your photos to save the image."));

  jest.spyOn(console, "warn").mockImplementation(() => {});
  save.mockRejectedValueOnce(new Error("boom"));
  await fireEvent.press(saveButton);
  await waitFor(() => expect(notify).toHaveBeenLastCalledWith("The image could not be saved."));
});

test("there are six stickers", () => {
  expect(STICKERS).toHaveLength(6);
});
