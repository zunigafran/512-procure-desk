import { Stack, useLocalSearchParams } from "expo-router";

import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";

export default function OrderScreen() {
  const { id } = useLocalSearchParams<"/orders/[id]">();

  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Stack.Screen options={{ title: `Order #${id}` }} />
      <Text className="text-lg font-semibold text-foreground">Order #{id}</Text>
      <Text className="text-center text-muted-foreground">
        Order details and reorder options will show up here.
      </Text>
    </View>
  );
}
