import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { PHOTO_SIZE } from "@/constants/theme";

type Props = {
  imgSource: number;
  selectedImage?: string;
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : imgSource;
  return <Image source={imageSource} style={styles.image} testID="photo-image" />;
}

const styles = StyleSheet.create({
  image: {
    ...PHOTO_SIZE,
    borderRadius: 18,
  },
});
