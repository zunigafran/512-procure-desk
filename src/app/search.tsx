import { Stack } from "expo-router";

import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";

export default function SearchScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Stack.Screen options={{ title: "Search" }} />
      <Text className="text-lg font-semibold text-foreground">Search</Text>
      <Text className="text-center text-muted-foreground">
        Search materials, SKUs, and brands. Coming soon.
      </Text>
    </View>
  );
}
