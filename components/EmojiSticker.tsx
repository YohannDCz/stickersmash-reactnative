import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

type Props = {
  imageSize: number;
  stickerSource: number;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  const scaleImage = useSharedValue(imageSize);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Double-tap toggles between the normal size and twice the size.
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      scaleImage.value = scaleImage.value === imageSize ? imageSize * 2 : imageSize;
    });

  const drag = Gesture.Pan().onChange((event) => {
    translateX.value += event.changeX;
    translateY.value += event.changeY;
  });

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
  }));

  const imageStyle = useAnimatedStyle(() => ({
    width: withSpring(scaleImage.value),
    height: withSpring(scaleImage.value),
  }));

  return (
    <GestureDetector gesture={drag}>
      <Animated.View style={[containerStyle, { position: "absolute", top: 0, left: 0 }]} testID="sticker">
        <GestureDetector gesture={doubleTap}>
          {/* The animated size must come last, or the fixed size overrides it and double-tap does nothing. */}
          <Animated.Image source={stickerSource} resizeMode="contain" style={imageStyle} />
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}
