import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ArrowRight,
  ChevronLeft,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react-native";
import { type ReactNode, useMemo, useRef, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
  useWindowDimensions,
} from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Status = "loading" | "error" | "ready";
type Brand = "SOHO Studio" | "Daltile" | "Mohawk";
type Material = "Tile" | "Mosaic" | "Stone" | "Hardwood" | "Vinyl" | "Carpet";
type Use = "Wall" | "Floor";
type Swatch = { x: number; y: number; zoom: number };
type Collection = {
  id: string;
  name: string;
  brand: Brand;
  material: Material;
  finish: string;
  sizes: string;
  photo: string;
  swatch: Swatch;
  color: string;
  surface: string;
  use: Use[];
  shape: string;
  scale: string;
  blurb?: string;
  isNew?: boolean;
};
type FacetKey = "brand" | "color" | "surface" | "use" | "shape" | "scale";
type Filters = Partial<Record<FacetKey, string>>;

const INK = "#111111";
const WIDE = 1024;
const SIDEBAR = 300;

const FOCUS = Platform.select({
  web: "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]",
});
const FOCUS_ON_INK = Platform.select({
  web: "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
});
const HOVER_UNDERLINE = Platform.select({ web: "group-hover:underline" });

const photo = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

const swatchPhoto = (id: string, { x, y, zoom }: Swatch, size: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${size}&h=${size}&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&q=80`;

const MATERIALS: Material[] = [
  "Tile",
  "Mosaic",
  "Stone",
  "Hardwood",
  "Vinyl",
  "Carpet",
];

const HOUSES: { brand: Brand; carries: string }[] = [
  { brand: "SOHO Studio", carries: "Mosaics, natural stone and porcelain" },
  { brand: "Daltile", carries: "Porcelain and ceramic tile" },
  { brand: "Mohawk", carries: "Hardwood, luxury vinyl and carpet" },
];

const FACETS: { key: FacetKey; label: string }[] = [
  { key: "brand", label: "House" },
  { key: "color", label: "Color" },
  { key: "surface", label: "Finish" },
  { key: "use", label: "Use" },
  { key: "shape", label: "Shape" },
  { key: "scale", label: "Size" },
];

const SIZES = ["Under 6″", "6–18″", "Large format 12×24+", "Plank", "Roll"];

// Example data only. Replace with your real catalog query; swatches are
// close-up crops of the example room photos until real tile images exist.
const EXAMPLE: Collection[] = [
  {
    id: "calacatta-line",
    name: "Calacatta Line",
    brand: "SOHO Studio",
    material: "Mosaic",
    finish: "Marble mosaic",
    sizes: "2×2 · 3×6 · Hex",
    photo: "photo-1556912173-3bb406ef7e77",
    swatch: { x: 0.62, y: 0.46, zoom: 10 },
    color: "White",
    surface: "Polished",
    use: ["Wall"],
    shape: "Hexagon",
    scale: "Under 6″",
    blurb: "Calacatta-look marble mosaic in hex and subway formats.",
    isNew: true,
  },
  {
    id: "kiln-zellige",
    name: "Kiln Zellige",
    brand: "SOHO Studio",
    material: "Mosaic",
    finish: "Glazed ceramic",
    sizes: "4×4 · 2×6",
    photo: "photo-1565538810643-b5bdb714032a",
    swatch: { x: 0.28, y: 0.49, zoom: 18 },
    color: "Blue",
    surface: "Glossy",
    use: ["Wall"],
    shape: "Rectangle",
    scale: "Under 6″",
  },
  {
    id: "linen-porcelain",
    name: "Linen Porcelain",
    brand: "Daltile",
    material: "Tile",
    finish: "Porcelain",
    sizes: "12×24 · 24×24",
    photo: "photo-1595515106969-1ce29566ff1c",
    swatch: { x: 0.45, y: 0.92, zoom: 5 },
    color: "Gray",
    surface: "Matte",
    use: ["Wall", "Floor"],
    shape: "Rectangle",
    scale: "Large format 12×24+",
  },
  {
    id: "harbor-oak",
    name: "Harbor Oak",
    brand: "Mohawk",
    material: "Hardwood",
    finish: "Engineered oak",
    sizes: "7″ plank",
    photo: "photo-1600210492486-724fe5c67fb0",
    swatch: { x: 0.03, y: 0.85, zoom: 12 },
    color: "Wood",
    surface: "Matte",
    use: ["Floor"],
    shape: "Plank",
    scale: "Plank",
  },
  {
    id: "slate-field",
    name: "Slate Field",
    brand: "Daltile",
    material: "Tile",
    finish: "Porcelain",
    sizes: "12×24 · 24×48",
    photo: "photo-1604709177225-055f99402ea3",
    swatch: { x: 0.08, y: 0.2, zoom: 6 },
    color: "Gray",
    surface: "Matte",
    use: ["Wall", "Floor"],
    shape: "Rectangle",
    scale: "Large format 12×24+",
  },
  {
    id: "travertine-edit",
    name: "Travertine Edit",
    brand: "SOHO Studio",
    material: "Stone",
    finish: "Honed travertine",
    sizes: "18×18 · 3×12",
    photo: "photo-1763485956343-61b0163a3e7e",
    swatch: { x: 0.8, y: 0.45, zoom: 4 },
    color: "Beige",
    surface: "Honed",
    use: ["Wall", "Floor"],
    shape: "Square",
    scale: "6–18″",
  },
  {
    id: "gloss-subway",
    name: "Gloss Subway",
    brand: "Daltile",
    material: "Tile",
    finish: "Glazed ceramic",
    sizes: "3×6 · 4×12",
    photo: "photo-1523413651479-597eb2da0ad6",
    swatch: { x: 0.5, y: 0.5, zoom: 3.5 },
    color: "White",
    surface: "Glossy",
    use: ["Wall"],
    shape: "Subway",
    scale: "Under 6″",
  },
  {
    id: "cedar-plank",
    name: "Cedar Plank",
    brand: "Mohawk",
    material: "Vinyl",
    finish: "Rigid core vinyl plank",
    sizes: "9×60",
    photo: "photo-1600607687939-ce8a6c25118c",
    swatch: { x: 0.97, y: 0.99, zoom: 14 },
    color: "Wood",
    surface: "Matte",
    use: ["Floor"],
    shape: "Plank",
    scale: "Plank",
  },
  {
    id: "greige-loop",
    name: "Greige Loop",
    brand: "Mohawk",
    material: "Carpet",
    finish: "Loop pile",
    sizes: "12′ roll",
    photo: "photo-1616486338812-3dadae4b4ace",
    swatch: { x: 0.85, y: 0.99, zoom: 10 },
    color: "Beige",
    surface: "Textured",
    use: ["Floor"],
    shape: "Broadloom",
    scale: "Roll",
  },
];

const useCatalog = () => ({
  status: "ready" as Status,
  collections: EXAMPLE,
  refetch: () => {},
});

const facetValues = (item: Collection, key: FacetKey): string[] =>
  key === "use" ? item.use : [item[key]];

function Frame({
  wide,
  className,
  children,
}: {
  wide: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <View
      className={cn(
        "w-full self-center",
        wide ? "max-w-[1200px] px-10" : "max-w-[760px] px-5",
        className,
      )}
    >
      {children}
    </View>
  );
}

function Header({ wide }: { wide: boolean }) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const button = cn(
    "size-11 items-center justify-center rounded-[4px] active:opacity-60",
    Platform.select({ web: "hover:bg-white/10" }),
    FOCUS_ON_INK,
  );

  return (
    <View className="bg-[#111]" style={{ paddingTop: top }}>
      <View
        className={cn(
          "h-14 w-full flex-row items-center self-center",
          wide ? "max-w-[1200px] px-7" : "max-w-[760px] px-2",
        )}
      >
        {router.canGoBack() ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => router.back()}
            className={button}
          >
            <ChevronLeft color="#fff" size={24} strokeWidth={1.75} />
          </Pressable>
        ) : null}
        <Text className="flex-1 px-3 text-[19px] font-bold tracking-[8px] text-white">
          512
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search collections"
          onPress={() => router.push("/search")}
          className={button}
        >
          <Search color="#fff" size={21} strokeWidth={1.75} />
        </Pressable>
      </View>
    </View>
  );
}

function MaterialNav({
  wide,
  material,
  onMaterial,
}: {
  wide: boolean;
  material: Material | null;
  onMaterial: (next: Material | null) => void;
}) {
  const items: { label: string; value: Material | null }[] = [
    { label: "All", value: null },
    ...MATERIALS.map((item) => ({ label: item, value: item })),
  ];

  const tabs = items.map(({ label, value }) => {
    const selected = material === value;
    return (
      <Pressable
        key={label}
        accessibilityRole="tab"
        accessibilityState={{ selected }}
        onPress={() => onMaterial(value)}
        className={cn(
          "group h-11 justify-center rounded-[4px] px-3 active:opacity-70",
          selected && "bg-[#E8C547]",
          FOCUS,
        )}
      >
        <Text
          className={cn(
            "text-[15px] font-medium text-[#111]",
            !selected && HOVER_UNDERLINE,
          )}
        >
          {label}
        </Text>
      </Pressable>
    );
  });

  return (
    <View
      accessibilityRole="tablist"
      className="border-b border-[#DADAD6] bg-[#F4F3EF]"
    >
      {wide ? (
        <View className="w-full max-w-[1200px] flex-row gap-1 self-center px-8 py-2">
          {tabs}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-1 px-3 py-2"
        >
          {tabs}
        </ScrollView>
      )}
    </View>
  );
}

function Spec({ children }: { children: string }) {
  return (
    <Text className="text-[11px] font-semibold uppercase leading-4 tracking-[1.6px] text-[#51514F]">
      {children}
    </Text>
  );
}

function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={cn(
        "h-11 flex-row items-center justify-center rounded-[4px] border px-4 active:opacity-70",
        selected
          ? "border-[#E8C547] bg-[#E8C547]"
          : cn(
              "border-[#CFCFCA]",
              Platform.select({ web: "hover:border-[#111]" }),
            ),
        FOCUS,
      )}
    >
      <Text className="text-sm font-medium text-[#111]">{label}</Text>
    </Pressable>
  );
}

function RemovableChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Remove ${label} filter`}
      onPress={onRemove}
      className={cn(
        "h-11 flex-row items-center gap-1.5 rounded-[4px] bg-[#111] px-4 active:opacity-70",
        Platform.select({ web: "hover:bg-[#333]" }),
        FOCUS,
      )}
    >
      <Text className="text-sm font-medium text-white">{label}</Text>
      <X color="#fff" size={14} strokeWidth={2} />
    </Pressable>
  );
}

function FacetPanel({
  options,
  filters,
  onToggle,
}: {
  options: Record<FacetKey, string[]>;
  filters: Filters;
  onToggle: (key: FacetKey, value: string) => void;
}) {
  return (
    <View className="gap-7">
      {FACETS.map(({ key, label }) => (
        <View key={key}>
          <Text
            accessibilityRole="header"
            className="border-b border-[#DADAD6] pb-2 text-[13px] font-semibold uppercase tracking-[2px] text-[#111]"
          >
            {label}
          </Text>
          <View className="flex-row flex-wrap gap-2 pt-3">
            {options[key].map((value) => (
              <Chip
                key={value}
                label={value}
                selected={filters[key] === value}
                onPress={() => onToggle(key, value)}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function FilterSheet({
  open,
  onClose,
  count,
  options,
  filters,
  onToggle,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  count: number;
  options: Record<FacetKey, string[]>;
  filters: Filters;
  onToggle: (key: FacetKey, value: string) => void;
  onClear: () => void;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const active = Object.keys(filters).length > 0;

  return (
    <Modal
      visible={open}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View
        className="flex-1 bg-[#F4F3EF]"
        style={{ paddingTop: Platform.OS === "ios" ? 0 : top }}
      >
        <View className="flex-row items-center border-b border-[#111] px-5 py-3">
          <Text
            accessibilityRole="header"
            className="flex-1 font-display text-[36px] font-normal leading-[42px] tracking-[-0.5px] text-[#111]"
          >
            Filters
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close filters"
            onPress={onClose}
            className={cn(
              "size-11 items-center justify-center rounded-[4px] active:opacity-60",
              FOCUS,
            )}
          >
            <X color={INK} size={22} strokeWidth={1.75} />
          </Pressable>
        </View>
        <ScrollView contentContainerClassName="px-5 py-6">
          <FacetPanel options={options} filters={filters} onToggle={onToggle} />
        </ScrollView>
        <View
          className="flex-row items-center gap-4 border-t border-[#DADAD6] px-5 pt-3"
          style={{ paddingBottom: 12 + bottom }}
        >
          {active ? (
            <Pressable
              accessibilityRole="button"
              onPress={onClear}
              className={cn("min-h-11 justify-center", FOCUS)}
            >
              <Text className="text-[15px] font-semibold text-[#111] underline">
                Clear all
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className={cn(
              "h-12 flex-1 items-center justify-center rounded-[4px] bg-[#111] active:opacity-70",
              FOCUS,
            )}
          >
            <Text className="text-[15px] font-semibold text-white">
              {count === 1 ? "Show 1 collection" : `Show ${count} collections`}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function CollectionCard({
  item,
  width,
  wide,
  onPress,
}: {
  item: Collection;
  width: number;
  wide: boolean;
  onPress: () => void;
}) {
  const swatch = wide ? 72 : 52;

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${item.name}, ${item.brand} ${item.finish}`}
      onPress={onPress}
      className={cn("group active:opacity-70", FOCUS)}
      style={{ width }}
    >
      <View
        className="overflow-hidden bg-[#E6E5E0]"
        style={{ height: Math.round(width * 1.25) }}
      >
        <Image
          source={{ uri: photo(item.photo, wide ? 800 : 500) }}
          style={{ flex: 1 }}
          contentFit="cover"
          transition={200}
          accessible={false}
        />
        {item.isNew ? (
          <View className="absolute left-2 top-2 rounded-[4px] bg-[#E8C547] px-2 py-1">
            <Text className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#111]">
              New
            </Text>
          </View>
        ) : null}
      </View>
      <View
        className={cn(
          "self-start rounded-[4px] bg-[#F4F3EF] p-1",
          wide ? "-mt-10 ml-4" : "-mt-[30px] ml-3",
        )}
      >
        <Image
          source={{
            uri: swatchPhoto(item.photo, item.swatch, swatch * 3),
          }}
          style={{ width: swatch, height: swatch, borderRadius: 3 }}
          contentFit="cover"
          transition={200}
          accessible={false}
        />
      </View>
      <View className="gap-1 pt-2.5">
        <Text
          className={cn(
            "font-display font-normal text-[#111]",
            HOVER_UNDERLINE,
            wide ? "text-[28px] leading-[32px]" : "text-[22px] leading-[26px]",
          )}
        >
          {item.name}
        </Text>
        <Spec>{wide ? `${item.brand} · ${item.finish}` : item.brand}</Spec>
        <Text className="text-[13px] font-normal leading-5 text-[#51514F]">
          {[
            ...(wide ? [] : [item.finish]),
            item.shape,
            item.use.join(" & "),
            item.surface,
          ].join(" · ")}
        </Text>
        <Text className="text-[13px] font-normal leading-5 text-[#3E3E3B]">
          {item.sizes}
        </Text>
      </View>
    </Pressable>
  );
}

function CatalogSkeleton({ coverHeight }: { coverHeight: number }) {
  return (
    <View className="gap-5">
      <View
        className="animate-pulse bg-[#E6E5E0]"
        style={{ height: coverHeight }}
      />
      <View className="gap-4 px-5">
        <View className="h-14 w-3/4 animate-pulse rounded bg-[#E6E5E0]" />
        <View className="h-4 w-1/2 animate-pulse rounded bg-[#E6E5E0]" />
        <View className="flex-row gap-3">
          {[0, 1].map((cell) => (
            <View
              key={cell}
              className="h-56 flex-1 animate-pulse rounded bg-[#E6E5E0]"
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <View className="items-start gap-3 px-5 py-16">
      <Text className="font-display text-[36px] font-normal leading-[42px] tracking-[-0.5px] text-[#111]">
        The collections didn&apos;t load.
      </Text>
      <Text className="text-[15px] leading-6 text-[#3E3E3B]">
        Check your connection and try again.
      </Text>
      <View className="mt-2">
        <OutlineAction label="Try again" onPress={onRetry} />
      </View>
    </View>
  );
}

function OutlineAction({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn(
        "h-11 justify-center rounded-[4px] border border-[#111] px-4 active:opacity-70",
        FOCUS,
      )}
    >
      <Text className="text-sm font-medium text-[#111]">{label}</Text>
    </Pressable>
  );
}

export default function ProductsScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const { status, collections, refetch } = useCatalog();
  const [material, setMaterial] = useState<Material | null>(null);
  const [filters, setFilters] = useState<Filters>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useSharedValue(0);
  const contentsTop = useRef(0);
  const reduceMotion = useReducedMotion();

  const wide = width >= WIDE;
  const coverHeight = wide
    ? Math.round(height * 0.58)
    : Math.round(Math.min(Math.min(width, 760) * 0.98, height * 0.42));
  const cover = collections.find((item) => item.isNew) ?? collections[0];

  const columns = wide ? 3 : 2;
  const gap = wide ? 24 : 12;
  const gridWidth = wide
    ? Math.min(width, 1200) - 80 - SIDEBAR
    : Math.min(width, 760) - 40;
  const cardWidth = Math.floor((gridWidth - gap * (columns - 1)) / columns);

  const options = useMemo(() => {
    const result = {} as Record<FacetKey, string[]>;
    for (const { key } of FACETS) {
      const values = [
        ...new Set(collections.flatMap((item) => facetValues(item, key))),
      ];
      result[key] =
        key === "brand"
          ? HOUSES.map((house) => house.brand)
          : key === "scale"
            ? SIZES.filter((size) => values.includes(size))
            : values;
    }
    return result;
  }, [collections]);

  const visible = useMemo(
    () =>
      collections.filter(
        (item) =>
          (!material || item.material === material) &&
          FACETS.every(({ key }) => {
            const value = filters[key];
            return !value || facetValues(item, key).includes(value);
          }),
      ),
    [collections, material, filters],
  );

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const coverStyle = useAnimatedStyle(() => {
    if (reduceMotion) return {};
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [-coverHeight, 0, coverHeight],
            [-coverHeight / 2, 0, coverHeight / 2],
          ),
        },
        {
          scale: interpolate(
            scrollY.value,
            [-coverHeight, 0],
            [2, 1],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const openCollection = (id: string) =>
    router.push({ pathname: "/1_products/[id]", params: { id } });

  const toContents = () =>
    scrollRef.current?.scrollTo({ y: contentsTop.current, animated: true });

  const chooseMaterial = (next: Material | null) => {
    setMaterial(next);
    toContents();
  };

  const toggleFilter = (key: FacetKey, value: string) =>
    setFilters((current) => {
      const next = { ...current };
      if (next[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });

  const removeFilter = (key: FacetKey) =>
    setFilters((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });

  const showHouse = (next: Brand) => {
    setFilters({ brand: next });
    setMaterial(null);
    toContents();
  };

  const clearFilters = () => {
    setMaterial(null);
    setFilters({});
  };

  const activeFilters = FACETS.flatMap(({ key }) => {
    const value = filters[key];
    return value ? [{ key, value }] : [];
  });

  const heading =
    [filters.brand, material?.toLowerCase()].filter(Boolean).join(" ") ||
    "All collections";

  return (
    <View
      className={cn(
        "flex-1 bg-[#F4F3EF]",
        Platform.select({
          web: "selection:bg-[#E8C547] selection:text-[#111]",
        }),
      )}
    >
      <StatusBar style="light" />
      <Header wide={wide} />
      <MaterialNav
        wide={wide}
        material={material}
        onMaterial={chooseMaterial}
      />

      {status === "loading" && <CatalogSkeleton coverHeight={coverHeight} />}
      {status === "error" && <ErrorState onRetry={refetch} />}
      {status === "ready" && cover && (
        <Animated.ScrollView
          ref={scrollRef}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 64 + bottom }}
        >
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`${cover.name}, new arrival from ${cover.brand}. Explore the collection`}
            onPress={() => openCollection(cover.id)}
            className={cn("group", FOCUS)}
          >
            <View
              className="overflow-hidden bg-[#E6E5E0]"
              style={{ height: coverHeight }}
            >
              <Animated.View style={[{ flex: 1 }, coverStyle]}>
                <Image
                  source={{ uri: photo(cover.photo, wide ? 2400 : 1400) }}
                  style={{ flex: 1 }}
                  contentFit="cover"
                  transition={250}
                  accessibilityLabel={`${cover.name} installed in a kitchen`}
                />
              </Animated.View>
              <View className="absolute inset-x-0 top-4">
                <Frame
                  wide={wide}
                  className="flex-row items-start justify-between"
                >
                  <View className="rounded-[4px] bg-[#E8C547] px-2.5 py-1.5">
                    <Text className="text-xs font-bold uppercase tracking-[1.6px] text-[#111]">
                      New arrival
                    </Text>
                  </View>
                  <View className="rounded-[4px] bg-[#F4F3EF] px-2.5 py-1.5">
                    <Text className="text-xs font-semibold uppercase tracking-[1.6px] text-[#51514F]">
                      Example catalog
                    </Text>
                  </View>
                </Frame>
              </View>
            </View>

            <Frame wide={wide}>
              <View
                className={
                  wide
                    ? "-ml-10 -mt-[136px] max-w-[85%] self-start bg-[#F4F3EF] pl-10 pr-14 pt-6"
                    : "-ml-5 -mt-16 mr-8 bg-[#F4F3EF] pl-5 pt-4"
                }
              >
                <Text
                  accessibilityRole="header"
                  className={cn(
                    "font-display font-normal text-[#111]",
                    wide
                      ? "text-[112px] leading-[108px] tracking-[-3px]"
                      : "text-[64px] leading-[62px] tracking-[-1.5px]",
                  )}
                >
                  {cover.name}
                </Text>
              </View>

              <View
                className={cn(
                  "flex-row items-baseline",
                  wide ? "gap-8 pt-5" : "justify-between gap-3 pt-3",
                )}
              >
                <Spec>{`${cover.brand} · ${cover.finish}`}</Spec>
                <Text className="text-[13px] font-normal text-[#3E3E3B]">
                  {cover.sizes}
                </Text>
              </View>
              {cover.blurb ? (
                <Text className="max-w-[520px] pt-3 text-[15px] font-normal leading-6 text-[#3E3E3B]">
                  {cover.blurb}
                </Text>
              ) : null}
              <View className="min-h-11 flex-row items-center gap-2 self-start pt-1">
                <Text
                  className={cn(
                    "text-[15px] font-semibold text-[#111] underline",
                    Platform.select({ web: "group-hover:decoration-2" }),
                  )}
                >
                  Explore the collection
                </Text>
                <ArrowRight color={INK} size={16} strokeWidth={2} />
              </View>
            </Frame>
          </Pressable>

          <View
            className="pt-10"
            onLayout={(event) => {
              contentsTop.current = event.nativeEvent.layout.y;
            }}
          >
            <Frame wide={wide} className={wide ? "flex-row" : undefined}>
              <View
                className={wide ? "pr-12" : undefined}
                style={wide ? { width: SIDEBAR } : undefined}
              >
                <View className="flex-row items-baseline justify-between border-b border-[#111] pb-2.5">
                  <Text
                    accessibilityRole="header"
                    className="text-[13px] font-semibold uppercase tracking-[2px] text-[#111]"
                  >
                    {heading}
                  </Text>
                  <Text className="text-[13px] font-normal text-[#51514F]">
                    {`${visible.length} of ${collections.length}`}
                  </Text>
                </View>
                <Text className="pt-2.5 text-[13px] font-normal leading-5 text-[#51514F]">
                  Example collections shown. Trade lines from SOHO Studio,
                  Daltile and Mohawk, sourced through 512.
                </Text>
                {wide ? (
                  <View className="pt-8">
                    <FacetPanel
                      options={options}
                      filters={filters}
                      onToggle={toggleFilter}
                    />
                  </View>
                ) : null}
              </View>

              <View className={wide ? "flex-1" : undefined}>
                {!wide || activeFilters.length > 0 ? (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className={cn("grow-0", !wide && "-mx-5")}
                    contentContainerClassName={cn(
                      "gap-2 pb-5",
                      wide ? undefined : "px-5 pt-4",
                    )}
                  >
                    {wide ? null : (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={
                          activeFilters.length
                            ? `Filters, ${activeFilters.length} applied`
                            : "Filters"
                        }
                        onPress={() => setSheetOpen(true)}
                        className={cn(
                          "h-11 flex-row items-center gap-2 rounded-[4px] border border-[#111] px-4 active:opacity-70",
                          FOCUS,
                        )}
                      >
                        <SlidersHorizontal
                          color={INK}
                          size={16}
                          strokeWidth={1.75}
                        />
                        <Text className="text-sm font-medium text-[#111]">
                          {activeFilters.length
                            ? `Filters · ${activeFilters.length}`
                            : "Filters"}
                        </Text>
                      </Pressable>
                    )}
                    {activeFilters.map(({ key, value }) => (
                      <RemovableChip
                        key={key}
                        label={value}
                        onRemove={() => removeFilter(key)}
                      />
                    ))}
                  </ScrollView>
                ) : null}

                {visible.length === 0 ? (
                  <View className="items-start gap-4 border-b border-[#DADAD6] pb-10">
                    <Text className="font-display text-[36px] font-normal leading-[42px] tracking-[-0.5px] text-[#111]">
                      No collections match these filters yet.
                    </Text>
                    <OutlineAction
                      label="Show all collections"
                      onPress={clearFilters}
                    />
                  </View>
                ) : (
                  <View
                    className="flex-row flex-wrap"
                    style={{ columnGap: gap, rowGap: wide ? 48 : 32 }}
                  >
                    {visible.map((item) => (
                      <CollectionCard
                        key={item.id}
                        item={item}
                        width={cardWidth}
                        wide={wide}
                        onPress={() => openCollection(item.id)}
                      />
                    ))}
                  </View>
                )}
              </View>
            </Frame>
          </View>

          <Frame wide={wide} className="mt-24">
            <View
              className={cn(
                "border-t border-[#111] pt-6",
                wide ? "flex-row items-end gap-12" : undefined,
              )}
            >
              <Text
                accessibilityRole="header"
                className={cn(
                  "font-display font-normal text-[#111]",
                  wide
                    ? "flex-1 text-[96px] leading-[96px] tracking-[-2.5px]"
                    : "text-[56px] leading-[58px] tracking-[-1px]",
                )}
              >
                The houses
              </Text>
              <Text
                className={cn(
                  "text-[15px] font-normal leading-6 text-[#3E3E3B]",
                  wide ? "w-[300px] pb-3" : "mt-3",
                )}
              >
                Choose a house to see only its collections.
              </Text>
            </View>

            <View className={wide ? "mt-14 gap-20" : "mt-8 gap-12"}>
              {HOUSES.map((house, index) => {
                const lines = collections.filter(
                  (item) => item.brand === house.brand,
                );
                const lead =
                  lines.find((item) => item.id !== cover.id) ?? lines[0];
                const selected = filters.brand === house.brand;
                const flip = wide && index % 2 === 1;
                return (
                  <Pressable
                    key={house.brand}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    accessibilityLabel={`Show ${house.brand} collections`}
                    onPress={() => showHouse(house.brand)}
                    className={cn("group active:opacity-70", FOCUS)}
                  >
                    <View
                      className="overflow-hidden bg-[#E6E5E0]"
                      style={{ height: wide ? 400 : 210 }}
                    >
                      {lead ? (
                        <Image
                          source={{
                            uri: photo(lead.photo, wide ? 2000 : 900),
                          }}
                          style={{ flex: 1 }}
                          contentFit="cover"
                          transition={250}
                          accessible={false}
                        />
                      ) : null}
                    </View>
                    <View
                      className={cn(
                        "flex-row items-center gap-3 bg-[#F4F3EF]",
                        wide
                          ? cn(
                              "-mt-[76px] pt-6",
                              flip ? "self-end pl-10" : "self-start pr-10",
                            )
                          : "-mt-12 self-start pr-5 pt-3",
                      )}
                    >
                      {selected ? (
                        <View className="size-2 rounded-full bg-[#E8C547]" />
                      ) : null}
                      <Text
                        className={cn(
                          "font-display font-normal text-[#111]",
                          HOVER_UNDERLINE,
                          wide
                            ? "text-[64px] leading-[68px] tracking-[-1.5px]"
                            : "text-[44px] leading-[48px] tracking-[-0.5px]",
                        )}
                      >
                        {house.brand}
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-4 border-b border-[#DADAD6] pb-4 pt-2">
                      <Text className="flex-1 text-[15px] font-normal leading-6 text-[#51514F]">
                        {house.carries}
                      </Text>
                      <Text className="text-[13px] font-normal text-[#51514F]">
                        {lines.length}{" "}
                        {lines.length === 1 ? "collection" : "collections"}
                      </Text>
                      <ArrowRight color={INK} size={18} strokeWidth={1.75} />
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </Frame>

          <Frame
            wide={wide}
            className={cn("mt-24", wide ? "flex-row" : undefined)}
          >
            {wide ? <View style={{ width: SIDEBAR }} /> : null}
            <View
              className={cn(
                "border-t border-[#111] pt-6",
                wide ? "flex-1" : undefined,
              )}
            >
              <Text
                className={cn(
                  "max-w-[760px] font-display font-normal text-[#111]",
                  wide
                    ? "text-[56px] leading-[62px] tracking-[-1.5px]"
                    : "text-[36px] leading-[42px] tracking-[-0.5px]",
                )}
              >
                Every price is confirmed by 512.
              </Text>
              <Text className="mt-4 max-w-[520px] text-[15px] font-normal leading-6 text-[#3E3E3B]">
                Open a collection, choose sizes and finishes, and request a
                quote. We confirm pricing and lead time with you before anything
                is ordered.
              </Text>
            </View>
          </Frame>
        </Animated.ScrollView>
      )}

      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        count={visible.length}
        options={options}
        filters={filters}
        onToggle={toggleFilter}
        onClear={() => setFilters({})}
      />
    </View>
  );
}
