import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/theme";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sticker Smash</Text>
      <Text style={styles.text}>
        Pick a photo, add a sticker, drag it where you want, double-tap it to make it bigger, then
        save the result to your photos (or download it on the web).
      </Text>
      <Text style={styles.text}>Built with Expo while following the official Expo tutorial.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 12,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.accent,
    fontSize: 24,
    fontWeight: "bold",
  },
  text: {
    color: colors.text,
    textAlign: "center",
    maxWidth: 420,
  },
});
