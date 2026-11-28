import { useRouter, type Href } from "expo-router";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Separator } from "../ui/separator";
import { Text } from "../ui/text";

type FooterLink = { label: string; href: Href };

const LINKS: FooterLink[] = [
  { label: "Products", href: "/1_products" },
  { label: "Spaces", href: "/2_spaces" },
  { label: "Request a quote", href: "/quote" },
];

// Example categories only. Replace with your real category slugs.
const SHOP: FooterLink[] = ["tile", "stone", "flooring", "cabinets"].map(
  (slug) => ({
    label: slug.charAt(0).toUpperCase() + slug.slice(1),
    href: { pathname: "/category/[slug]", params: { slug } },
  }),
);

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  const router = useRouter();

  return (
    <View className="flex-1">
      <Text
        variant="smallBold"
        className="mb-1 uppercase tracking-[1.8px] text-footer-foreground/70"
      >
        {title}
      </Text>
      {links.map(({ label, href }) => (
        <Pressable
          key={label}
          accessibilityRole="link"
          onPress={() => router.push(href)}
          className="min-h-4 justify-center active:opacity-60"
        >
          <Text variant="link" className="text-footer-foreground">
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Footer() {
  const { bottom } = useSafeAreaInsets();

  return (
    <View
      className="w-full border-t border-footer-foreground/20 bg-footer px-6 pt-10"
      style={{ paddingBottom: bottom + 32 }}
    >
      <View className="w-full max-w-[1180px] gap-4 self-center">
        <View className="gap-1">
          <Text className="text-[19px] font-bold tracking-[8px] text-footer-foreground">
            512
          </Text>
          <Text variant="subtitle" className="text-footer-foreground/70">
            Procure Desk
          </Text>
        </View>

        <View className="flex-row gap-6">
          <Column title="Explore" links={LINKS} />
          <Column title="Shop" links={SHOP} />
        </View>

        <Separator className="bg-footer-foreground/20" />

        <Text variant="small" className="text-footer-foreground/70">
          © {new Date().getFullYear()} 512 Procure Desk. All rights reserved.
        </Text>
      </View>
    </View>
  );
}
