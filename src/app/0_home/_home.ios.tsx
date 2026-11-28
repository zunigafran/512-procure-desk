import Brands from "@/components/homepage/brands";
import Kicker from "@/components/homepage/kicker";
import ProcureHero from "@/components/homepage/procure-hero";
import { SpacesRow } from "@/components/homepage/spaces-card";
import Veteran from "@/components/homepage/veteran";
import { Container } from "@/components/shared/container";
import { Footer } from "@/components/shared/footer";
import MobileNavbar, {
  useHeaderScroll,
} from "@/components/shared/mobile-navbar";
import { ScrollView, View } from "react-native";

export default function HomeIOS() {
  const { collapsed, onScroll, onReveal } = useHeaderScroll();

  return (
    <Container>
      <View className="w-full flex-1">
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ flexGrow: 1 }}
          style={{ backgroundColor: "transparent" }}
          className="flex-1"
        >
          <ProcureHero />
          <Kicker />
          <SpacesRow />
          <Brands />
          <Veteran />
          <Footer />
        </ScrollView>
        <MobileNavbar collapsed={collapsed} onReveal={onReveal} />
      </View>
    </Container>
  );
}
