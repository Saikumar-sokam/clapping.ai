import { Dimensions, PixelRatio, Platform } from "react-native";

const {width: w, fontScale: div} = Dimensions.get('window');

export const adjust = (size: number) => {
  const scale = w / 320;
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return size / div;
  }
};