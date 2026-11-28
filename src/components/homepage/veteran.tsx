import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { Text } from "../ui/text";
import { View } from "../ui/view";

const Veteran = () => {
  return (
    <View
      id="veteran"
      className="relative w-full overflow-hidden px-4 py-16 items-center justify-center"
    >
      <Image
        source={require("@/assets/images/usflag.jpg")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="center"
        pointerEvents="none"
        accessible={false}
      />
      <View
        pointerEvents="none"
        className="absolute inset-0 bg-white/50"
      />
      <Text className="relative w-full text-center font-medium text-2xl">
        512 Procure Desk is a Veteran-Owned Business
      </Text>
    </View>
  );
};

export default Veteran;
