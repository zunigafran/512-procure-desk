import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";

import { Text } from "@/components/ui/text";
import { type SpaceHome, spacesHome } from "@/data/spacesAll";
import { Button } from "../ui/button";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";

export function ContentCard({
  space,
  width,
}: {
  space: SpaceHome;
  width: number;
}) {
  return (
    <Link href={space.href} asChild>
      <Pressable className="active:opacity-80" style={{ width }}>
        <View className="relative overflow-hidden">
          <Image
            source={space.image}
            style={{ width: "100%", aspectRatio: 1 }}
            contentFit="cover"
            accessible={false}
          />
          <View className="absolute inset-0 items-center justify-center gap-8 bg-black/25 p-2">
            <Text className="text-center text-2xl font-semibold text-white">
              {space.headline}
            </Text>
            <Button
              variant="outline"
              className="flex-row items-center rounded-full gap-1"
            >
              <Text className="text-sm font-normal">{space.buttonText}</Text>
            </Button>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

export function SpacesRow() {
  const { width } = useWindowDimensions();
  const cardWidth = Math.round(width / 2);

  return (
    <Carousel itemWidth={cardWidth} align="start" loop>
      <CarouselContent
        data={spacesHome}
        keyExtractor={(space) => space.id}
        renderItem={({ item }) => (
          <CarouselItem>
            <ContentCard space={item} width={cardWidth} />
          </CarouselItem>
        )}
      />
    </Carousel>
  );
}
