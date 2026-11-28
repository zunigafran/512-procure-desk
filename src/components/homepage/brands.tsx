import {
    Marquee,
    MarqueeContent,
    MarqueeEdge,
    MarqueeItem,
    MarqueeView,
} from "@/components/ui/marquee";
import { Text } from "@/components/ui/text";

const brands = ["Item 1", "Item 2", "Item 3"];

export default function Brands() {
  return (
    <Marquee className="bg-[#f8f8f8]" autoFill pauseOnInteraction>
      <MarqueeEdge side="start" color="#f8f8f8" />
      <MarqueeView>
        <MarqueeContent>
          {brands.map((brand) => (
            <MarqueeItem key={brand} className="py-6">
              <Text className="text-2xl">{brand}</Text>
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </MarqueeView>
      <MarqueeEdge side="end" color="#f8f8f8" />
    </Marquee>
  );
}
