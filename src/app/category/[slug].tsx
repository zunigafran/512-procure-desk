import { Stack, useLocalSearchParams } from "expo-router";

import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<"/category/[slug]">();
  const title = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Stack.Screen options={{ title }} />
      <Text className="text-lg font-semibold text-foreground">{title}</Text>
      <Text className="text-center text-muted-foreground">
        Products in this category will show up here.
      </Text>
    </View>
  );
}
