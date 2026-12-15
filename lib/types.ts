import type { ComponentRef, RefObject } from "react";
import type { View } from "react-native";

/** Ref to a mounted <View>. */
export type ViewRef = RefObject<ComponentRef<typeof View> | null>;
