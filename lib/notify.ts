import { Alert, Platform } from "react-native";

/** Shows a short message: a native alert on phones, window.alert on the web. */
export function notify(message: string) {
  if (Platform.OS === "web") {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}
