import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArrowRight, ChevronLeft, Search, X } from "lucide-react-native";
import { type ReactNode, useMemo, useRef, useState } from "react";
import {
  type GestureResponderEvent,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
  type ViewStyle,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect } from "react-native-svg";

type Status = "loading" | "error" | "ready";
type Brand = "SOHO Studio" | "Daltile" | "Mohawk";
type Material = "Tile" | "Mosaic" | "Stone" | "Hardwood" | "Vinyl" | "Carpet";
type Use = "Wall" | "Floor";
type Bond = "stack" | "running" | "plank" | "roll" | "hex";
// Inches, as laid: w runs across the wall or floor, h runs up it.
// For hex, w is the flat-to-flat width.
type Format = { label: string; w: number; h: number; bond: Bond };
type Collection = {
  id: string;
  name: string;
  brand: Brand;
  material: Material;
  finish: string;
  sizes: string;
  photo: string;
  focus: { x: number; y: number };
  format: Format;
  tone: { fill: string; joint: string };
  color: string;
  surface: string;
  use: Use[];
  shape: string;
  scale: string;
};
type FacetKey = "brand" | "color" | "surface" | "use" | "shape" | "scale";
type Filters = Partial<Record<FacetKey, string>>;

const INK = "#0F0F0F";
const WIDE = 1024;
const ASIDE = 300;

const DISPLAY = "font-display font-normal text-[#0F0F0F]";
const BODY = "font-body font-normal";
const UI = "font-ui font-normal";
const MONO = "font-mono font-normal";
const CAPS =
  "font-ui font-normal text-[11px] uppercase leading-4 tracking-[1.4px]";

const FOCUS = Platform.select({
  web: "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F0F0F]",
});
const HOVER_BRONZE = Platform.select({
  web: "transition-colors duration-200 group-hover:text-[#8A6A3B]",
});

const FEET_MIN = 1;
const FEET_MAX = 16;
const STOPS = [1, 2, 4, 8, 16];
const toTrack = (feet: number) =>
  Math.log(feet / FEET_MIN) / Math.log(FEET_MAX / FEET_MIN);
const toFeet = (t: number) => FEET_MIN * (FEET_MAX / FEET_MIN) ** t;
const roundFeet = (feet: number) => Math.round(feet * 2) / 2;
const feetLabel = (feet: number) => `${feet} ft`;

const photo = (
  id: string,
  { x, y }: { x: number; y: number },
  width: number,
  height: number,
) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&crop=focalpoint&fp-x=${x}&fp-y=${y}&q=80`;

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

// Example data only. Replace with your real catalog query. Tones are
// approximations for the layout drawing, not color-matched samples.
const EXAMPLE: Collection[] = [
  {
    id: "calacatta-line",
    name: "Calacatta Line",
    brand: "SOHO Studio",
    material: "Mosaic",
    finish: "Marble mosaic",
    sizes: "2×2 · 3×6 · Hex",
    photo: "photo-1556912173-3bb406ef7e77",
    focus: { x: 0.62, y: 0.46 },
    format: { label: "2″ hex", w: 2, h: 2, bond: "hex" },
    tone: { fill: "#ECEAE5", joint: "#C4BFB6" },
    color: "White",
    surface: "Polished",
    use: ["Wall"],
    shape: "Hexagon",
    scale: "Under 6″",
  },
  {
    id: "kiln-zellige",
    name: "Kiln Zellige",
    brand: "SOHO Studio",
    material: "Mosaic",
    finish: "Glazed ceramic",
    sizes: "4×4 · 2×6",
    photo: "photo-1565538810643-b5bdb714032a",
    focus: { x: 0.28, y: 0.49 },
    format: { label: "2×6", w: 6, h: 2, bond: "running" },
    tone: { fill: "#2E5873", joint: "#D9D3C7" },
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
    focus: { x: 0.45, y: 0.8 },
    format: { label: "12×24", w: 24, h: 12, bond: "running" },
    tone: { fill: "#CBC7BE", joint: "#A9A499" },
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
    focus: { x: 0.3, y: 0.8 },
    format: { label: "7″ plank", w: 48, h: 7, bond: "plank" },
    tone: { fill: "#A9865F", joint: "#7A5E40" },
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
    focus: { x: 0.3, y: 0.4 },
    format: { label: "24×48", w: 48, h: 24, bond: "stack" },
    tone: { fill: "#707373", joint: "#545757" },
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
    focus: { x: 0.7, y: 0.5 },
    format: { label: "18×18", w: 18, h: 18, bond: "stack" },
    tone: { fill: "#D8C8AC", joint: "#B9A787" },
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
    focus: { x: 0.5, y: 0.5 },
    format: { label: "3×6", w: 6, h: 3, bond: "running" },
    tone: { fill: "#F2F1ED", joint: "#C9C6BE" },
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
    focus: { x: 0.6, y: 0.85 },
    format: { label: "9×60", w: 60, h: 9, bond: "plank" },
    tone: { fill: "#B48F66", joint: "#8A6B4A" },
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
    focus: { x: 0.6, y: 0.85 },
    format: { label: "12′ roll", w: 144, h: 144, bond: "roll" },
    tone: { fill: "#BAB3A7", joint: "#958E82" },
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

const STAGGER = [0, 0.38, 0.72, 0.17, 0.55, 0.86, 0.29, 0.64];

function layoutJoints(
  format: Format,
  width: number,
  height: number,
  feet: number,
) {
  const ppi = width / (feet * 12);
  const cw = format.w * ppi;
  const ch = format.h * ppi;
  const parts: string[] = [];
  if (!(cw >= 2 && ch >= 2 && height > 0)) {
    return { d: "", stroke: 0, opacity: 0 };
  }
  const px = (value: number) => value.toFixed(2);

  if (format.bond === "hex") {
    const side = cw / Math.sqrt(3);
    for (let row = 0; (row - 1) * side * 1.5 < height; row++) {
      const cy = row * side * 1.5;
      for (let col = -1; (col - 1) * cw < width; col++) {
        const cx = col * cw + ((row % 2) * cw) / 2;
        parts.push(
          `M${px(cx - cw / 2)} ${px(cy + side / 2)}V${px(cy - side / 2)}L${px(cx)} ${px(cy - side)}L${px(cx + cw / 2)} ${px(cy - side / 2)}`,
        );
      }
    }
  } else if (format.bond !== "roll") {
    for (let y = ch; y < height; y += ch) parts.push(`M0 ${px(y)}H${width}`);
  }
  if (format.bond === "stack" || format.bond === "roll") {
    for (let x = cw; x < width; x += cw) parts.push(`M${px(x)} 0V${height}`);
  } else if (format.bond !== "hex") {
    for (let row = 0; row * ch < height; row++) {
      const shift =
        format.bond === "running" ? (row % 2) / 2 : STAGGER[row % 8];
      const top = row * ch;
      const bottom = Math.min(height, top + ch);
      for (let x = shift * cw; x < width; x += cw) {
        if (x > 0) parts.push(`M${px(x)} ${px(top)}V${px(bottom)}`);
      }
    }
  }

  const cell = Math.min(cw, ch);
  return {
    d: parts.join(""),
    stroke: Math.min(1.25, Math.max(0.5, ppi * 0.125)),
    opacity: Math.min(1, Math.max(0.25, (cell - 1) / 4)),
  };
}

function LayoutSpecimen({
  item,
  width,
  height,
  feet,
}: {
  item: Collection;
  width: number;
  height: number;
  feet: number;
}) {
  const joints = useMemo(
    () => layoutJoints(item.format, width, height, feet),
    [item.format, width, height, feet],
  );

  return (
    <View
      className="overflow-hidden border border-[#DCDCD6]"
      style={{ width, height }}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          <Rect width={width} height={height} fill={item.tone.fill} />
          <Path
            d={joints.d}
            fill="none"
            stroke={item.tone.joint}
            strokeWidth={joints.stroke}
            strokeOpacity={joints.opacity}
          />
        </Svg>
      ) : null}
    </View>
  );
}

function DimensionRule({
  label,
  feet,
  width,
}: {
  label: string;
  feet: number;
  width: number;
}) {
  return (
    <View
      style={{ width }}
      accessibilityLabel={`${label} format, drawn ${feet} feet wide`}
    >
      <View className="h-[7px] flex-row items-center">
        <View className="h-[7px] w-px bg-[#0F0F0F]" />
        <View className="h-px flex-1 bg-[#0F0F0F]" />
        <View className="h-[7px] w-px bg-[#0F0F0F]" />
      </View>
      <View className="mt-1.5 flex-row justify-between gap-2">
        <Text className={cn(MONO, "text-[11px] leading-4 text-[#0F0F0F]")}>
          {label}
        </Text>
        <Text className={cn(MONO, "text-[11px] leading-4 text-[#8A6A3B]")}>
          {feetLabel(feet)}
        </Text>
      </View>
    </View>
  );
}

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
        wide ? "max-w-[1360px] px-10" : "max-w-[760px] px-5",
        className,
      )}
    >
      {children}
    </View>
  );
}

function TopBar({ wide }: { wide: boolean }) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const button = cn(
    "size-11 items-center justify-center active:opacity-50",
    FOCUS,
  );

  return (
    <View className="bg-[#FAFAF8]" style={{ paddingTop: top }}>
      <View
        className={cn(
          "h-14 w-full flex-row items-center self-center",
          wide ? "max-w-[1360px] px-8" : "max-w-[760px] px-2",
        )}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/")
          }
          className={button}
        >
          <ChevronLeft color={INK} size={24} strokeWidth={1.25} />
        </Pressable>
        <Text
          className={cn(
            UI,
            "flex-1 px-3 text-[15px] leading-5 tracking-[6px] text-[#0F0F0F]",
          )}
        >
          512
        </Text>
        {wide ? (
          <Pressable
            accessibilityRole="search"
            accessibilityLabel="Search collections"
            onPress={() => router.push("/search")}
            className={cn(
              "group h-11 w-[300px] flex-row items-center justify-between border-b border-[#0F0F0F]",
              FOCUS,
            )}
          >
            <Text
              className={cn(
                BODY,
                "text-[15px] leading-5 text-[#5E5E59]",
                HOVER_BRONZE,
              )}
            >
              Search collections, houses, formats
            </Text>
            <Search color={INK} size={18} strokeWidth={1.25} />
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Search collections"
            onPress={() => router.push("/search")}
            className={button}
          >
            <Search color={INK} size={22} strokeWidth={1.25} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

function MaterialRow({
  wide,
  counts,
  material,
  onMaterial,
}: {
  wide: boolean;
  counts: Record<string, number>;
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
        accessibilityLabel={`${label}, ${counts[label]} collections`}
        onPress={() => onMaterial(value)}
        className={cn("group h-12 justify-center px-3", FOCUS)}
      >
        <View className="flex-row items-start gap-1">
          <Text
            className={cn(
              UI,
              "text-[15px] leading-5",
              selected ? "text-[#0F0F0F]" : "text-[#5E5E59]",
              !selected && HOVER_BRONZE,
            )}
          >
            {label}
          </Text>
          <Text className={cn(MONO, "text-[11px] leading-3 text-[#5E5E59]")}>
            {counts[label]}
          </Text>
        </View>
        <View
          className={cn(
            "absolute inset-x-3 bottom-0 h-[2px]",
            selected ? "bg-[#8A6A3B]" : "bg-transparent",
          )}
        />
      </Pressable>
    );
  });

  return (
    <View accessibilityRole="tablist" className="border-y border-[#DCDCD6]">
      {wide ? (
        <View className="w-full max-w-[1360px] flex-row gap-2 self-center px-7">
          {tabs}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="px-2"
        >
          {tabs}
        </ScrollView>
      )}
    </View>
  );
}

function ScaleControl({
  feet,
  onFeet,
}: {
  feet: number;
  onFeet: (next: number) => void;
}) {
  const [width, setWidth] = useState(0);
  const trackLeft = useRef(0);
  const t = toTrack(feet);

  const setFromX = (x: number) => {
    if (width <= 0) return;
    const clamped = Math.min(1, Math.max(0, x / width));
    onFeet(roundFeet(toFeet(clamped)));
  };

  const onGrant = (event: GestureResponderEvent) => {
    const { pageX, locationX } = event.nativeEvent;
    trackLeft.current = pageX - locationX;
    setFromX(locationX);
  };

  const onMove = (event: GestureResponderEvent) =>
    setFromX(event.nativeEvent.pageX - trackLeft.current);

  const step = (direction: 1 | -1) => {
    const next =
      direction === 1
        ? STOPS.find((stop) => stop > feet)
        : [...STOPS].reverse().find((stop) => stop < feet);
    if (next !== undefined) onFeet(next);
  };

  const keyboard =
    Platform.OS === "web"
      ? {
          onKeyDown: (event: { key: string; preventDefault: () => void }) => {
            if (event.key === "ArrowRight" || event.key === "ArrowUp") {
              event.preventDefault();
              step(1);
            } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
              event.preventDefault();
              step(-1);
            }
          },
        }
      : {};

  return (
    <View>
      <View className="flex-row items-end justify-between">
        <Text className={cn(CAPS, "pb-1 text-[#0F0F0F]")}>Layout scale</Text>
        <Text className={cn(MONO, "text-[28px] leading-8 text-[#8A6A3B]")}>
          {feetLabel(feet)}
        </Text>
      </View>
      <View
        accessible
        focusable
        accessibilityRole="adjustable"
        accessibilityLabel="Layout scale"
        accessibilityHint="Sets the width every tile layout below is drawn at"
        accessibilityValue={{
          min: FEET_MIN,
          max: FEET_MAX,
          now: feet,
          text: `${feet} feet wide`,
        }}
        accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
        onAccessibilityAction={(event) =>
          step(event.nativeEvent.actionName === "increment" ? 1 : -1)
        }
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={onGrant}
        onResponderMove={onMove}
        className={cn(
          "mt-1 h-11 justify-center",
          Platform.select({ web: "cursor-pointer" }),
          FOCUS,
        )}
        {...keyboard}
      >
        <View pointerEvents="none" className="h-px bg-[#DCDCD6]" />
        {STOPS.map((stop) => (
          <View
            key={stop}
            pointerEvents="none"
            className="absolute h-[9px] w-px bg-[#B4B4AE]"
            style={{ left: Math.min(toTrack(stop) * width, width - 1) }}
          />
        ))}
        <View
          pointerEvents="none"
          className="absolute left-0 h-[2px] bg-[#8A6A3B]"
          style={{ width: t * width }}
        />
        <View
          pointerEvents="none"
          className="absolute size-[18px] rounded-full bg-[#8A6A3B]"
          style={{ left: t * width - 9 }}
        />
      </View>
      <View className="h-11">
        {STOPS.map((stop, index) => {
          const selected = stop === feet;
          const edge =
            index === 0
              ? "items-start"
              : index === STOPS.length - 1
                ? "items-end"
                : "items-center";
          return (
            <Pressable
              key={stop}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`Draw layouts ${stop} feet wide`}
              onPress={() => onFeet(stop)}
              className={cn(
                "group absolute h-11 w-11 justify-center",
                edge,
                FOCUS,
              )}
              style={{
                left: Math.min(
                  Math.max(toTrack(stop) * width - 22, 0),
                  width - 44,
                ),
              }}
            >
              <Text
                className={cn(
                  MONO,
                  "text-[11px] leading-4",
                  selected ? "text-[#0F0F0F]" : "text-[#5E5E59]",
                  HOVER_BRONZE,
                )}
              >
                {feetLabel(stop)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text className={cn(BODY, "text-[13px] leading-5 text-[#5E5E59]")}>
        {`Every layout below is drawn ${feet} ft wide, so formats compare at true scale.`}
      </Text>
    </View>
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
      className={cn("group h-11 justify-center active:opacity-70", FOCUS)}
    >
      <Text
        className={cn(
          UI,
          "text-[15px] leading-5",
          selected ? "text-[#0F0F0F]" : "text-[#5E5E59]",
          !selected && HOVER_BRONZE,
        )}
      >
        {label}
      </Text>
      <View
        className={cn(
          "absolute inset-x-0 bottom-2 h-[2px]",
          selected ? "bg-[#8A6A3B]" : "bg-transparent",
        )}
      />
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
        "h-11 flex-row items-center gap-2 border border-[#0F0F0F] px-4 active:opacity-70",
        Platform.select({ web: "hover:border-[#8A6A3B]" }),
        FOCUS,
      )}
    >
      <Text className={cn(UI, "text-[14px] leading-5 text-[#0F0F0F]")}>
        {label}
      </Text>
      <X color={INK} size={14} strokeWidth={1.5} />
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
            className={cn(CAPS, "text-[#0F0F0F]")}
          >
            {label}
          </Text>
          <View className="flex-row flex-wrap gap-x-5 pt-1">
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
        className="flex-1 bg-[#FAFAF8]"
        style={{ paddingTop: Platform.OS === "ios" ? 0 : top }}
      >
        <View className="flex-row items-center border-b border-[#DCDCD6] py-3 pl-5 pr-3">
          <Text
            accessibilityRole="header"
            className={cn(
              DISPLAY,
              "flex-1 text-[40px] leading-[44px] tracking-[-1.6px]",
            )}
          >
            Refine
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close filters"
            onPress={onClose}
            className={cn(
              "size-11 items-center justify-center active:opacity-50",
              FOCUS,
            )}
          >
            <X color={INK} size={22} strokeWidth={1.25} />
          </Pressable>
        </View>
        <ScrollView contentContainerClassName="px-5 py-7">
          <FacetPanel options={options} filters={filters} onToggle={onToggle} />
        </ScrollView>
        <View
          className="flex-row items-center gap-5 border-t border-[#DCDCD6] px-5 pt-3"
          style={{ paddingBottom: 12 + bottom }}
        >
          {active ? (
            <Pressable
              accessibilityRole="button"
              onPress={onClear}
              className={cn("min-h-11 justify-center", FOCUS)}
            >
              <Text
                className={cn(
                  UI,
                  "text-[15px] leading-5 text-[#0F0F0F] underline",
                )}
              >
                Clear all
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className={cn(
              "h-12 flex-1 items-center justify-center border border-[#0F0F0F] active:opacity-60",
              Platform.select({ web: "hover:border-[#8A6A3B]" }),
              FOCUS,
            )}
          >
            <Text className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}>
              {count === 1 ? "Show 1 collection" : `Show ${count} collections`}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function Specimen({
  item,
  width,
  wide,
  feet,
  onPress,
}: {
  item: Collection;
  width: number;
  wide: boolean;
  feet: number;
  onPress: () => void;
}) {
  const gap = 8;
  const panel = Math.max(0, Math.round((width - gap) / 2));
  const photoWidth = Math.max(0, width - gap - panel);
  const height = Math.round(Math.min(Math.max(width * 0.5, 170), 260));

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${item.name}, ${item.brand} ${item.finish}, ${item.sizes}`}
      onPress={onPress}
      className={cn("group active:opacity-80", FOCUS)}
      style={{ width }}
    >
      <View>
        <Text
          className={cn(
            DISPLAY,
            HOVER_BRONZE,
            wide
              ? "text-[58px] leading-[58px] tracking-[-2.3px]"
              : "text-[46px] leading-[46px] tracking-[-1.8px]",
          )}
        >
          {item.name}
        </Text>
      </View>
      <View className="mt-3 flex-row" style={{ gap, height }}>
        <View
          className="overflow-hidden bg-[#EFEFEB]"
          style={{ width: photoWidth, height }}
        >
          <Image
            source={{
              uri: photo(
                item.photo,
                item.focus,
                Math.round(photoWidth * 2),
                height * 2,
              ),
            }}
            style={{ flex: 1 }}
            contentFit="cover"
            transition={200}
            accessible={false}
          />
        </View>
        <LayoutSpecimen item={item} width={panel} height={height} feet={feet} />
      </View>
      <View className="mt-3 flex-row justify-end">
        <DimensionRule label={item.format.label} feet={feet} width={panel} />
      </View>
      <Text className={cn(CAPS, "mt-3 text-[#0F0F0F]")}>
        {`${item.brand} · ${item.finish}`}
      </Text>
      <Text className={cn(MONO, "mt-1.5 text-[12px] leading-4 text-[#0F0F0F]")}>
        {item.sizes}
      </Text>
      <Text className={cn(BODY, "mt-1 text-[13px] leading-5 text-[#5E5E59]")}>
        {[item.shape, item.use.join(" & "), item.surface].join(" · ")}
      </Text>
    </Pressable>
  );
}

function CatalogSkeleton({ wide }: { wide: boolean }) {
  return (
    <Frame wide={wide} className="gap-5 pt-10">
      <View className="h-16 w-3/4 animate-pulse bg-[#EFEFEB]" />
      <View className="h-4 w-1/2 animate-pulse bg-[#EFEFEB]" />
      <View className="mt-6 h-12 w-2/3 animate-pulse bg-[#EFEFEB]" />
      <View className="h-48 animate-pulse bg-[#EFEFEB]" />
    </Frame>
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
        "h-11 justify-center border border-[#0F0F0F] px-5 active:opacity-70",
        Platform.select({ web: "hover:border-[#8A6A3B]" }),
        FOCUS,
      )}
    >
      <Text className={cn(UI, "text-[14px] leading-5 text-[#0F0F0F]")}>
        {label}
      </Text>
    </Pressable>
  );
}

function ErrorState({ wide, onRetry }: { wide: boolean; onRetry: () => void }) {
  return (
    <Frame wide={wide} className="items-start gap-3 py-16">
      <Text
        className={cn(DISPLAY, "text-[40px] leading-[44px] tracking-[-1.6px]")}
      >
        The collections didn&apos;t load.
      </Text>
      <Text className={cn(BODY, "text-[15px] leading-6 text-[#5E5E59]")}>
        Check your connection and try again.
      </Text>
      <View className="mt-2">
        <OutlineAction label="Try again" onPress={onRetry} />
      </View>
    </Frame>
  );
}

export default function ProductsScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const { status, collections, refetch } = useCatalog();
  const [material, setMaterial] = useState<Material | null>(null);
  const [filters, setFilters] = useState<Filters>({});
  const [feet, setFeet] = useState(4);
  const [sheetOpen, setSheetOpen] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const listTop = useRef(0);

  const wide = width >= WIDE;
  const frameWidth = Math.max(
    0,
    wide ? Math.min(width, 1360) - 80 : Math.min(width, 760) - 40,
  );
  const columnGap = 48;
  const mainWidth = wide ? frameWidth - ASIDE - 64 : frameWidth;
  const specimenWidth = wide
    ? Math.floor((mainWidth - columnGap) / 2)
    : mainWidth;

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: collections.length };
    for (const item of MATERIALS) {
      result[item] = collections.filter((c) => c.material === item).length;
    }
    return result;
  }, [collections]);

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

  const openCollection = (id: string) =>
    router.push({ pathname: "/1_products/[id]", params: { id } });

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
    scrollRef.current?.scrollTo({ y: listTop.current, animated: true });
  };

  const clearFilters = () => {
    setMaterial(null);
    setFilters({});
  };

  const activeFilters = FACETS.flatMap(({ key }) => {
    const value = filters[key];
    return value ? [{ key, value }] : [];
  });

  const heading = material
    ? filters.brand
      ? `${filters.brand} ${material.toLowerCase()}`
      : material
    : (filters.brand ?? "All collections");

  const asideStyle =
    Platform.OS === "web"
      ? ({ position: "sticky", top: 24 } as unknown as ViewStyle)
      : undefined;

  return (
    <View
      className={cn(
        "flex-1 bg-[#FAFAF8]",
        Platform.select({
          web: "selection:bg-[#8A6A3B] selection:text-[#FAFAF8]",
        }),
      )}
    >
      <StatusBar style="dark" />
      <TopBar wide={wide} />

      {status === "loading" && <CatalogSkeleton wide={wide} />}
      {status === "error" && <ErrorState wide={wide} onRetry={refetch} />}
      {status === "ready" && (
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 72 + bottom }}
        >
          <Frame
            wide={wide}
            className={cn(
              wide ? "flex-row items-end gap-16 pb-10 pt-12" : "pb-7 pt-4",
            )}
          >
            <View className={wide ? "flex-1" : undefined}>
              <Text
                accessibilityRole="header"
                className={cn(
                  DISPLAY,
                  wide
                    ? "text-[96px] leading-[92px] tracking-[-3.8px]"
                    : "text-[60px] leading-[60px] tracking-[-2.4px]",
                )}
              >
                Collections
              </Text>
              <Text
                className={cn(
                  MONO,
                  "pt-3 text-[11px] uppercase leading-4 tracking-[0.8px] text-[#5E5E59]",
                )}
              >
                {`Example catalog · ${collections.length} collections · ${HOUSES.length} houses`}
              </Text>
            </View>
            <Text
              className={cn(
                BODY,
                "text-[15px] leading-6 text-[#0F0F0F]",
                wide ? "w-[300px] pb-1" : "max-w-[520px] pt-4",
              )}
            >
              Trade lines from SOHO Studio, Daltile and Mohawk, sourced through
              512 for approved buyers. Every price is quoted.
            </Text>
          </Frame>

          <MaterialRow
            wide={wide}
            counts={counts}
            material={material}
            onMaterial={setMaterial}
          />

          <View
            onLayout={(event) => {
              listTop.current = event.nativeEvent.layout.y;
            }}
          >
            <Frame
              wide={wide}
              className={wide ? "flex-row-reverse gap-16 pt-10" : "pt-6"}
            >
              <View
                className={wide ? "self-start" : undefined}
                style={wide ? [{ width: ASIDE }, asideStyle] : undefined}
              >
                <ScaleControl feet={feet} onFeet={setFeet} />
                {wide ? (
                  <View className="mt-8 border-t border-[#DCDCD6] pt-7">
                    <FacetPanel
                      options={options}
                      filters={filters}
                      onToggle={toggleFilter}
                    />
                  </View>
                ) : null}
              </View>

              <View style={{ width: mainWidth }}>
                <View
                  className={cn(
                    "min-h-11 flex-row items-center gap-3 border-b border-[#0F0F0F]",
                    wide ? "pb-3" : "mt-6",
                  )}
                >
                  <Text
                    accessibilityRole="header"
                    className={cn(
                      UI,
                      "shrink text-[15px] leading-5 text-[#0F0F0F]",
                    )}
                  >
                    {heading}
                  </Text>
                  <Text
                    className={cn(
                      MONO,
                      "flex-1 text-[12px] leading-4 text-[#5E5E59]",
                    )}
                  >
                    {`${visible.length} of ${collections.length}`}
                  </Text>
                  {wide ? null : (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={
                        activeFilters.length
                          ? `Refine, ${activeFilters.length} applied`
                          : "Refine by house, color, finish, use, shape and size"
                      }
                      onPress={() => setSheetOpen(true)}
                      className={cn(
                        "h-11 flex-row items-center gap-1.5 pl-3 active:opacity-60",
                        FOCUS,
                      )}
                    >
                      <Text
                        className={cn(
                          UI,
                          "text-[15px] leading-5 text-[#0F0F0F] underline",
                        )}
                      >
                        Refine
                      </Text>
                      {activeFilters.length ? (
                        <Text
                          className={cn(
                            MONO,
                            "text-[12px] leading-4 text-[#8A6A3B]",
                          )}
                        >
                          {activeFilters.length}
                        </Text>
                      ) : null}
                    </Pressable>
                  )}
                </View>

                {activeFilters.length > 0 ? (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className={cn("grow-0", !wide && "-mx-5")}
                    contentContainerClassName={cn(
                      "gap-2 pt-4",
                      !wide && "px-5",
                    )}
                  >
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
                  <View className="items-start gap-5 pt-10">
                    <Text
                      className={cn(
                        DISPLAY,
                        "text-[40px] leading-[44px] tracking-[-1.6px]",
                      )}
                    >
                      No collections match these filters yet.
                    </Text>
                    <OutlineAction
                      label="Show all collections"
                      onPress={clearFilters}
                    />
                  </View>
                ) : (
                  <View
                    className="flex-row flex-wrap pt-8"
                    style={{ columnGap, rowGap: wide ? 72 : 56 }}
                  >
                    {visible.map((item) => (
                      <Specimen
                        key={item.id}
                        item={item}
                        width={specimenWidth}
                        wide={wide}
                        feet={feet}
                        onPress={() => openCollection(item.id)}
                      />
                    ))}
                  </View>
                )}
              </View>
            </Frame>
          </View>

          <Frame wide={wide} className={wide ? "mt-32" : "mt-24"}>
            <View className="flex-row items-baseline justify-between border-b border-[#0F0F0F] pb-3">
              <Text
                accessibilityRole="header"
                className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}
              >
                Houses
              </Text>
              <Text
                className={cn(MONO, "text-[12px] leading-4 text-[#5E5E59]")}
              >
                {`${HOUSES.length} houses`}
              </Text>
            </View>
            {HOUSES.map((house) => {
              const lines = collections.filter(
                (item) => item.brand === house.brand,
              ).length;
              const selected = filters.brand === house.brand;
              return (
                <Pressable
                  key={house.brand}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Show ${house.brand} collections`}
                  onPress={() => showHouse(house.brand)}
                  className={cn(
                    "group border-b border-[#DCDCD6] active:opacity-70",
                    wide ? "flex-row items-end gap-10 py-8" : "gap-2 py-6",
                    FOCUS,
                  )}
                >
                  <Text
                    className={cn(
                      DISPLAY,
                      HOVER_BRONZE,
                      selected && "text-[#8A6A3B]",
                      wide
                        ? "flex-1 text-[88px] leading-[88px] tracking-[-3.5px]"
                        : "text-[44px] leading-[46px] tracking-[-1.8px]",
                    )}
                  >
                    {house.brand}
                  </Text>
                  <View
                    className={cn(
                      "flex-row items-center gap-4",
                      wide ? "w-[420px] pb-2" : undefined,
                    )}
                  >
                    <Text
                      className={cn(
                        BODY,
                        "flex-1 text-[15px] leading-6 text-[#5E5E59]",
                      )}
                    >
                      {house.carries}
                    </Text>
                    <Text
                      className={cn(
                        MONO,
                        "text-[12px] leading-4 text-[#0F0F0F]",
                      )}
                    >
                      {lines}
                    </Text>
                    <ArrowRight color={INK} size={18} strokeWidth={1.25} />
                  </View>
                </Pressable>
              );
            })}
          </Frame>

          <Frame
            wide={wide}
            className={cn(wide ? "mt-32 flex-row gap-16" : "mt-20")}
          >
            <Text
              className={cn(
                DISPLAY,
                wide
                  ? "flex-1 text-[56px] leading-[60px] tracking-[-2.2px]"
                  : "text-[36px] leading-[40px] tracking-[-1.4px]",
              )}
            >
              {"Every price is confirmed by\u00A0512."}
            </Text>
            <Text
              className={cn(
                BODY,
                "text-[15px] leading-6 text-[#5E5E59]",
                wide ? "w-[420px] pt-3" : "mt-4 max-w-[520px]",
              )}
            >
              Open a collection, choose sizes and finishes, and request a quote.
              We confirm pricing and lead time with you before anything is
              ordered.
            </Text>
          </Frame>
        </ScrollView>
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
