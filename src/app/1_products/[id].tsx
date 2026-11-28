import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ArrowRight,
  ChevronLeft,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react-native";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
  AccessibilityInfo,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Status = "loading" | "error" | "notFound" | "ready";
type Brand = "SOHO Studio" | "Daltile" | "Mohawk";
type Unit = { one: string; many: string };
type Line = {
  id: string;
  name: string;
  brand: Brand;
  material: string;
  thickness: string;
  ratings: [string, string][];
  shade: string;
  use: string;
  unit: Unit;
};
type Sku = {
  id: string;
  line: string;
  format: string;
  finish: string;
  color: string;
  perUnit: string;
  coverage: string;
};
type Product = {
  sku: Sku;
  line: Line;
  name: string;
  specs: [string, string][];
  siblings: Sku[];
};
type Sent = { kind: "quote" | "sample"; summary: string } | null;

const INK = "#0F0F0F";
const BRONZE = "#8A6A3B";
const QUIET = "#5E5E59";
const WIDE = 1024;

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
const HOVER_BORDER = Platform.select({ web: "hover:border-[#8A6A3B]" });
const SELECTION = Platform.select({
  web: "selection:bg-[#8A6A3B] selection:text-[#FAFAF8]",
});
// Caret and selection in bronze on every platform; system blue is the only
// chroma this world does not own.
const INPUT_INK = {
  selectionColor: BRONZE,
  cursorColor: BRONZE,
  style: Platform.select<object>({ web: { caretColor: BRONZE }, default: {} }),
};

const BOX: Unit = { one: "box", many: "boxes" };
const LINEAR: Unit = { one: "linear ft", many: "linear ft" };

// Example data only. Replace with the catalog query. Every value here is a
// placeholder: formats, thicknesses, ratings and box counts are illustrative,
// not product facts.
const LINES: Line[] = [
  {
    id: "calacatta-line",
    name: "Calacatta Line",
    brand: "SOHO Studio",
    material: "Marble mosaic, mesh mounted",
    thickness: "10 mm",
    ratings: [["Slip rating", "DCOF 0.38, dry areas"]],
    shade: "V3, moderate",
    use: "Wall, interior",
    unit: BOX,
  },
  {
    id: "kiln-zellige",
    name: "Kiln Zellige",
    brand: "SOHO Studio",
    material: "Hand-cut glazed terracotta",
    thickness: "11 mm",
    ratings: [["Slip rating", "Not rated for floors"]],
    shade: "V4, substantial",
    use: "Wall, interior",
    unit: BOX,
  },
  {
    id: "linen-porcelain",
    name: "Linen Porcelain",
    brand: "Daltile",
    material: "Color-body porcelain",
    thickness: "9 mm",
    ratings: [
      ["Wear rating", "PEI 4"],
      ["Slip rating", "DCOF 0.42"],
    ],
    shade: "V2, slight",
    use: "Wall and floor, interior and covered exterior",
    unit: BOX,
  },
  {
    id: "harbor-oak",
    name: "Harbor Oak",
    brand: "Mohawk",
    material: "Engineered white oak, 3 mm wear layer",
    thickness: "12 mm",
    ratings: [["Install", "Nail, glue or float"]],
    shade: "Natural character grade",
    use: "Floor, interior, above and on grade",
    unit: BOX,
  },
  {
    id: "slate-field",
    name: "Slate Field",
    brand: "Daltile",
    material: "Color-body porcelain",
    thickness: "10 mm",
    ratings: [
      ["Wear rating", "PEI 5"],
      ["Slip rating", "DCOF 0.46"],
    ],
    shade: "V3, moderate",
    use: "Wall and floor, interior and exterior",
    unit: BOX,
  },
  {
    id: "travertine-edit",
    name: "Travertine Edit",
    brand: "SOHO Studio",
    material: "Filled and honed travertine",
    thickness: "12 mm",
    ratings: [["Slip rating", "DCOF 0.44"]],
    shade: "V3, moderate",
    use: "Wall and floor, interior",
    unit: BOX,
  },
  {
    id: "gloss-subway",
    name: "Gloss Subway",
    brand: "Daltile",
    material: "Glazed ceramic",
    thickness: "8 mm",
    ratings: [["Wear rating", "PEI 1, walls only"]],
    shade: "V1, uniform",
    use: "Wall, interior",
    unit: BOX,
  },
  {
    id: "cedar-plank",
    name: "Cedar Plank",
    brand: "Mohawk",
    material: "Rigid core vinyl, 20 mil wear layer",
    thickness: "6.5 mm with attached pad",
    ratings: [["Install", "Floating click"]],
    shade: "Low repeat, 24 unique faces",
    use: "Floor, interior, all grades",
    unit: BOX,
  },
  {
    id: "greige-loop",
    name: "Greige Loop",
    brand: "Mohawk",
    material: "Solution-dyed nylon loop pile",
    thickness: "Pile height 6 mm",
    ratings: [["Traffic rating", "Heavy residential"]],
    shade: "Dye lot matched per order",
    use: "Floor, interior",
    unit: LINEAR,
  },
];

const SKUS: Sku[] = [
  {
    id: "calacatta-line--2x2-polished",
    line: "calacatta-line",
    format: "2×2",
    finish: "Polished",
    color: "White",
    perUnit: "10 sheets",
    coverage: "9.7 sq ft",
  },
  {
    id: "calacatta-line--3x6-honed",
    line: "calacatta-line",
    format: "3×6",
    finish: "Honed",
    color: "White",
    perUnit: "8 sheets",
    coverage: "8.0 sq ft",
  },
  {
    id: "calacatta-line--hex-polished",
    line: "calacatta-line",
    format: "2″ hex",
    finish: "Polished",
    color: "White",
    perUnit: "10 sheets",
    coverage: "9.2 sq ft",
  },
  {
    id: "calacatta-line--hex-honed",
    line: "calacatta-line",
    format: "2″ hex",
    finish: "Honed",
    color: "White",
    perUnit: "10 sheets",
    coverage: "9.2 sq ft",
  },
  {
    id: "kiln-zellige--4x4-blue",
    line: "kiln-zellige",
    format: "4×4",
    finish: "Glossy",
    color: "Blue",
    perUnit: "50 pieces",
    coverage: "5.4 sq ft",
  },
  {
    id: "kiln-zellige--4x4-white",
    line: "kiln-zellige",
    format: "4×4",
    finish: "Glossy",
    color: "White",
    perUnit: "50 pieces",
    coverage: "5.4 sq ft",
  },
  {
    id: "kiln-zellige--2x6-blue",
    line: "kiln-zellige",
    format: "2×6",
    finish: "Glossy",
    color: "Blue",
    perUnit: "60 pieces",
    coverage: "5.0 sq ft",
  },
  {
    id: "kiln-zellige--2x6-green",
    line: "kiln-zellige",
    format: "2×6",
    finish: "Glossy",
    color: "Green",
    perUnit: "60 pieces",
    coverage: "5.0 sq ft",
  },
  {
    id: "linen-porcelain--12x24-matte",
    line: "linen-porcelain",
    format: "12×24",
    finish: "Matte",
    color: "Gray",
    perUnit: "8 pieces",
    coverage: "15.5 sq ft",
  },
  {
    id: "linen-porcelain--12x24-matte-ivory",
    line: "linen-porcelain",
    format: "12×24",
    finish: "Matte",
    color: "Ivory",
    perUnit: "8 pieces",
    coverage: "15.5 sq ft",
  },
  {
    id: "linen-porcelain--24x24-matte",
    line: "linen-porcelain",
    format: "24×24",
    finish: "Matte",
    color: "Gray",
    perUnit: "4 pieces",
    coverage: "15.5 sq ft",
  },
  {
    id: "harbor-oak--7-plank-matte",
    line: "harbor-oak",
    format: "7″ plank",
    finish: "Matte",
    color: "Natural",
    perUnit: "6 planks",
    coverage: "23.3 sq ft",
  },
  {
    id: "harbor-oak--7-plank-fog",
    line: "harbor-oak",
    format: "7″ plank",
    finish: "Matte",
    color: "Fog",
    perUnit: "6 planks",
    coverage: "23.3 sq ft",
  },
  {
    id: "slate-field--12x24-matte",
    line: "slate-field",
    format: "12×24",
    finish: "Matte",
    color: "Gray",
    perUnit: "6 pieces",
    coverage: "11.6 sq ft",
  },
  {
    id: "slate-field--24x48-matte",
    line: "slate-field",
    format: "24×48",
    finish: "Matte",
    color: "Gray",
    perUnit: "2 pieces",
    coverage: "15.5 sq ft",
  },
  {
    id: "slate-field--24x48-matte-black",
    line: "slate-field",
    format: "24×48",
    finish: "Matte",
    color: "Black",
    perUnit: "2 pieces",
    coverage: "15.5 sq ft",
  },
  {
    id: "travertine-edit--18x18-honed",
    line: "travertine-edit",
    format: "18×18",
    finish: "Honed",
    color: "Beige",
    perUnit: "6 pieces",
    coverage: "13.5 sq ft",
  },
  {
    id: "travertine-edit--3x12-honed",
    line: "travertine-edit",
    format: "3×12",
    finish: "Honed",
    color: "Beige",
    perUnit: "40 pieces",
    coverage: "10.0 sq ft",
  },
  {
    id: "gloss-subway--3x6-white",
    line: "gloss-subway",
    format: "3×6",
    finish: "Glossy",
    color: "White",
    perUnit: "80 pieces",
    coverage: "10.0 sq ft",
  },
  {
    id: "gloss-subway--3x6-black",
    line: "gloss-subway",
    format: "3×6",
    finish: "Glossy",
    color: "Black",
    perUnit: "80 pieces",
    coverage: "10.0 sq ft",
  },
  {
    id: "gloss-subway--4x12-white",
    line: "gloss-subway",
    format: "4×12",
    finish: "Glossy",
    color: "White",
    perUnit: "30 pieces",
    coverage: "10.0 sq ft",
  },
  {
    id: "cedar-plank--9x60-matte",
    line: "cedar-plank",
    format: "9×60",
    finish: "Matte",
    color: "Cedar",
    perUnit: "7 planks",
    coverage: "26.3 sq ft",
  },
  {
    id: "cedar-plank--9x60-driftwood",
    line: "cedar-plank",
    format: "9×60",
    finish: "Matte",
    color: "Driftwood",
    perUnit: "7 planks",
    coverage: "26.3 sq ft",
  },
  {
    id: "greige-loop--12-roll",
    line: "greige-loop",
    format: "12′ roll",
    finish: "Textured",
    color: "Greige",
    perUnit: "12 ft wide",
    coverage: "12 sq ft per linear ft",
  },
];

const itemCode = (sku: Sku) =>
  sku.id
    .replace("--", "-")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "");

const buildProduct = (sku: Sku, line: Line): Product => ({
  sku,
  line,
  name: `${line.name} ${sku.format}`,
  specs: [
    ["Material", line.material],
    ["Size", sku.format],
    ["Thickness", line.thickness],
    ["Finish", sku.finish],
    ["Color", sku.color],
    ...line.ratings,
    ["Shade variation", line.shade],
    [`Per ${line.unit.one}`, `${sku.perUnit} · ${sku.coverage}`],
    ["Use", line.use],
    ["Item", itemCode(sku)],
  ],
  siblings: SKUS.filter((s) => s.line === line.id),
});

// Resolves a SKU id, or a collection id to that collection's first SKU.
const useProduct = (id: string | undefined) =>
  useMemo(() => {
    const sku =
      SKUS.find((s) => s.id === id) ?? SKUS.find((s) => s.line === id);
    const line = sku && LINES.find((l) => l.id === sku.line);
    return {
      status: (sku && line ? "ready" : "notFound") as Status,
      product: sku && line ? buildProduct(sku, line) : null,
      refetch: () => {},
    };
  }, [id]);

const useReduceMotion = () => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => live && setReduce(v));
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduce,
    );
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return reduce;
};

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
            router.canGoBack() ? router.back() : router.replace("/1_products")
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

function OutlineAction({
  label,
  onPress,
  tall,
  className,
  disabled,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  tall?: boolean;
  className?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "items-center justify-center border border-[#0F0F0F] px-5 active:opacity-70",
        tall ? "h-12" : "h-11",
        disabled ? "opacity-50" : HOVER_BORDER,
        FOCUS,
        className,
      )}
    >
      <Text
        className={cn(
          UI,
          tall ? "text-[15px]" : "text-[14px]",
          "leading-5 text-[#0F0F0F]",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn("min-h-11 justify-center self-start", FOCUS)}
    >
      <Text
        className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F] underline")}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function SectionHeading({ title, count }: { title: string; count?: string }) {
  return (
    <View className="flex-row items-end justify-between border-b border-[#0F0F0F] pb-3">
      <Text
        accessibilityRole="header"
        className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}
      >
        {title}
      </Text>
      {count ? (
        <Text className={cn(MONO, "text-[12px] leading-4 text-[#5E5E59]")}>
          {count}
        </Text>
      ) : null}
    </View>
  );
}

function SpecTable({
  specs,
  wide,
}: {
  specs: [string, string][];
  wide: boolean;
}) {
  return (
    <View accessibilityRole="list">
      {specs.map(([label, value]) => (
        <View
          key={label}
          className="min-h-11 flex-row items-start border-b border-[#DCDCD6] py-3"
        >
          <Text
            className={cn(UI, "text-[15px] leading-5 text-[#5E5E59]")}
            style={{ width: wide ? 240 : 132 }}
          >
            {label}
          </Text>
          <Text
            className={cn(MONO, "flex-1 text-[13px] leading-5 text-[#0F0F0F]")}
          >
            {value}
          </Text>
        </View>
      ))}
    </View>
  );
}

function SiblingRow({
  sku,
  current,
  onPress,
}: {
  sku: Sku;
  current: boolean;
  onPress: () => void;
}) {
  const detail = `${sku.finish} · ${sku.color}`;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${sku.format}, ${detail}${current ? ", this page" : ""}`}
      accessibilityState={{ selected: current }}
      disabled={current}
      onPress={onPress}
      className={cn(
        "group min-h-[60px] flex-row items-center border-b border-[#DCDCD6] py-3",
        !current && "active:opacity-60",
        FOCUS,
      )}
    >
      <Text
        className={cn(
          MONO,
          "w-[96px] text-[15px] leading-5 text-[#0F0F0F]",
          !current && HOVER_BRONZE,
        )}
      >
        {sku.format}
      </Text>
      <View className="flex-1 flex-row">
        <View className={cn("pb-1", current && "border-b-2 border-[#8A6A3B]")}>
          <Text
            className={cn(
              UI,
              "text-[15px] leading-5",
              current ? "text-[#0F0F0F]" : "text-[#5E5E59]",
              !current && HOVER_BRONZE,
            )}
          >
            {detail}
          </Text>
        </View>
      </View>
      {current ? null : <ArrowRight color={INK} size={18} strokeWidth={1.25} />}
    </Pressable>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  multiline,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  error?: string;
  multiline?: boolean;
  autoFocus?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <View>
      <Text className={cn(CAPS, "text-[#0F0F0F]")}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={QUIET}
        multiline={multiline}
        autoFocus={autoFocus}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        textAlignVertical={multiline ? "top" : "center"}
        selectionColor={INPUT_INK.selectionColor}
        cursorColor={INPUT_INK.cursorColor}
        className={cn(
          BODY,
          "mt-1 text-[16px] leading-6 text-[#0F0F0F]",
          multiline ? "min-h-[88px] py-2" : "h-11",
          Platform.select({ web: "outline-none" }),
        )}
        style={[
          INPUT_INK.style,
          {
            borderBottomColor: INK,
            borderBottomWidth: focused || error ? 2 : 1,
          },
        ]}
      />
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className={cn(BODY, "mt-2 text-[13px] leading-5 text-[#0F0F0F]")}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function QuantityField({
  value,
  onChange,
  unit,
  perUnit,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  unit: Unit;
  perUnit: string;
  error?: string;
}) {
  const n = parseInt(value, 10);
  const valid = Number.isInteger(n) && n >= 1;
  const step = (d: number) =>
    onChange(String(Math.max(1, (valid ? n : 0) + d)));
  const stepper = cn(
    "size-11 items-center justify-center border border-[#0F0F0F] active:opacity-60",
    HOVER_BORDER,
    FOCUS,
  );

  return (
    <View>
      <Text className={cn(CAPS, "text-[#0F0F0F]")}>Quantity</Text>
      <View className="mt-2 flex-row items-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Fewer ${unit.many}`}
          onPress={() => step(-1)}
          className={stepper}
        >
          <Minus color={INK} size={18} strokeWidth={1.25} />
        </Pressable>
        <TextInput
          accessibilityLabel={`Quantity in ${unit.many}`}
          value={value}
          onChangeText={(t) => onChange(t.replace(/[^0-9]/g, "").slice(0, 5))}
          inputMode="numeric"
          keyboardType="number-pad"
          selectTextOnFocus
          selectionColor={INPUT_INK.selectionColor}
          cursorColor={INPUT_INK.cursorColor}
          className={cn(
            MONO,
            "h-11 w-[104px] text-center text-[28px] leading-8 text-[#8A6A3B]",
            Platform.select({ web: "outline-none" }),
          )}
          style={[
            INPUT_INK.style,
            { borderBottomColor: INK, borderBottomWidth: error ? 2 : 1 },
          ]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`More ${unit.many}`}
          onPress={() => step(1)}
          className={stepper}
        >
          <Plus color={INK} size={18} strokeWidth={1.25} />
        </Pressable>
        <Text className={cn(UI, "ml-4 text-[15px] leading-5 text-[#0F0F0F]")}>
          {valid && n === 1 ? unit.one : unit.many}
        </Text>
      </View>
      <Text className={cn(BODY, "mt-2 text-[13px] leading-5 text-[#5E5E59]")}>
        {`1 ${unit.one} = ${perUnit}. Example figures.`}
      </Text>
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className={cn(BODY, "mt-2 text-[13px] leading-5 text-[#0F0F0F]")}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function RequestSheet({
  open,
  title,
  product,
  sendLabel,
  sending,
  onClose,
  onSend,
  children,
}: {
  open: boolean;
  title: string;
  product: Product;
  sendLabel: string;
  sending: boolean;
  onClose: () => void;
  onSend: () => void;
  children: ReactNode;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const reduce = useReduceMotion();
  const action = (
    <OutlineAction
      tall
      label={sending ? "Sending…" : sendLabel}
      disabled={sending}
      onPress={onSend}
    />
  );

  return (
    <Modal
      visible={open}
      animationType={reduce ? "fade" : "slide"}
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View
        className={cn("flex-1 bg-[#FAFAF8]", SELECTION)}
        style={{
          flex: 1,
          backgroundColor: "#FAFAF8",
          height: Platform.OS === "web" ? "100%" : undefined,
          paddingTop: Platform.OS === "ios" ? 0 : top,
        }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="w-full max-w-[640px] flex-1 self-center"
          style={{ flex: 1 }}
        >
          <View className="flex-row items-center border-b border-[#DCDCD6] py-3 pl-5 pr-3">
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                "flex-1 text-[40px] leading-[44px] tracking-[-1.6px]",
              )}
            >
              {title}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Close ${title.toLowerCase()}`}
              onPress={onClose}
              className={cn(
                "size-11 items-center justify-center active:opacity-50",
                FOCUS,
              )}
            >
              <X color={INK} size={22} strokeWidth={1.25} />
            </Pressable>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            className="flex-1"
            contentContainerClassName="gap-8 px-5 pb-10 pt-7"
          >
            <View>
              <Text className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}>
                {product.name}
              </Text>
              <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
                {`${product.line.brand} · ${product.sku.finish} · ${product.sku.color}`}
              </Text>
            </View>
            {children}
          </ScrollView>
          <View
            className="border-t border-[#DCDCD6] px-5 pt-3"
            style={{ paddingBottom: 12 + bottom }}
          >
            {action}
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

function QuoteSheet({
  open,
  product,
  onClose,
  onSent,
}: {
  open: boolean;
  product: Product;
  onClose: () => void;
  onSent: (summary: string) => void;
}) {
  const unit = product.line.unit;
  const [quantity, setQuantity] = useState("1");
  const [project, setProject] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ quantity?: string; project?: string }>(
    {},
  );
  const [sending, setSending] = useState(false);

  const send = () => {
    const n = parseInt(quantity, 10);
    const next: typeof errors = {};
    if (!Number.isInteger(n) || n < 1)
      next.quantity = `Enter a whole number of ${unit.many}.`;
    if (!project.trim()) next.project = "Name the project or job this is for.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    // Replace with the quote request call once the API exists.
    setTimeout(() => {
      setSending(false);
      onSent(
        `${n} ${n === 1 ? unit.one : unit.many} of ${product.name} for ${project.trim()}`,
      );
    }, 900);
  };

  return (
    <RequestSheet
      open={open}
      title="Request quote"
      product={product}
      sendLabel="Send quote request"
      sending={sending}
      onClose={onClose}
      onSend={send}
    >
      <QuantityField
        value={quantity}
        onChange={(v) => {
          setQuantity(v);
          if (errors.quantity)
            setErrors((e) => ({ ...e, quantity: undefined }));
        }}
        unit={unit}
        perUnit={`${product.sku.perUnit} · ${product.sku.coverage}`}
        error={errors.quantity}
      />
      <Field
        label="Project or job"
        value={project}
        onChange={(v) => {
          setProject(v);
          if (errors.project) setErrors((e) => ({ ...e, project: undefined }));
        }}
        placeholder="Address or job name"
        error={errors.project}
      />
      <Field
        label="Notes, optional"
        value={notes}
        onChange={setNotes}
        placeholder="Trim, delivery window, anything 512 should know"
        multiline
      />
      <Text className={cn(BODY, "text-[13px] leading-5 text-[#5E5E59]")}>
        512 confirms price and lead time after reviewing the request. Nothing is
        ordered until you approve the quote.
      </Text>
    </RequestSheet>
  );
}

function SampleSheet({
  open,
  product,
  onClose,
  onSent,
}: {
  open: boolean;
  product: Product;
  onClose: () => void;
  onSent: (summary: string) => void;
}) {
  const [project, setProject] = useState("");
  const [shipTo, setShipTo] = useState("");
  const [errors, setErrors] = useState<{ project?: string; shipTo?: string }>(
    {},
  );
  const [sending, setSending] = useState(false);

  const send = () => {
    const next: typeof errors = {};
    if (!project.trim()) next.project = "Name the project or job this is for.";
    if (!shipTo.trim()) next.shipTo = "Add the address the sample ships to.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    // Replace with the sample request call once the API exists.
    setTimeout(() => {
      setSending(false);
      onSent(`A sample of ${product.name} for ${project.trim()}`);
    }, 900);
  };

  return (
    <RequestSheet
      open={open}
      title="Request sample"
      product={product}
      sendLabel="Send sample request"
      sending={sending}
      onClose={onClose}
      onSend={send}
    >
      <Field
        label="Project or job"
        value={project}
        onChange={(v) => {
          setProject(v);
          if (errors.project) setErrors((e) => ({ ...e, project: undefined }));
        }}
        placeholder="Address or job name"
        error={errors.project}
      />
      <Field
        label="Ship to"
        value={shipTo}
        onChange={(v) => {
          setShipTo(v);
          if (errors.shipTo) setErrors((e) => ({ ...e, shipTo: undefined }));
        }}
        placeholder="Street, city, state, ZIP"
        error={errors.shipTo}
        multiline
      />
      <Text className={cn(BODY, "text-[13px] leading-5 text-[#5E5E59]")}>
        512 confirms what ships and when after reviewing the request.
      </Text>
    </RequestSheet>
  );
}

function Actions({
  sent,
  wide,
  onQuote,
  onSample,
  onReset,
}: {
  sent: Sent;
  wide: boolean;
  onQuote: () => void;
  onSample: () => void;
  onReset: () => void;
}) {
  if (sent) {
    return (
      <View accessibilityLiveRegion="polite" className="gap-1">
        <Text className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}>
          {sent.kind === "quote"
            ? "Quote request sent."
            : "Sample request sent."}
        </Text>
        <Text className={cn(BODY, "text-[13px] leading-5 text-[#5E5E59]")}>
          {sent.summary}.{" "}
          {sent.kind === "quote"
            ? "512 will confirm price and lead time."
            : "512 will confirm what ships and when."}
        </Text>
        <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
          Example only · nothing was sent to 512 yet
        </Text>
        <TextLink label="Send another request" onPress={onReset} />
      </View>
    );
  }
  return (
    <View className="flex-row gap-3">
      <OutlineAction
        tall
        label="Request quote"
        onPress={onQuote}
        className={wide ? "min-w-[220px]" : "flex-1 px-3"}
      />
      <OutlineAction
        tall
        label="Request sample"
        onPress={onSample}
        className={wide ? "min-w-[220px]" : "flex-1 px-3"}
      />
    </View>
  );
}

function ProductSkeleton({ wide }: { wide: boolean }) {
  return (
    <Frame wide={wide} className="gap-5 pt-10">
      <View className="h-16 w-3/4 animate-pulse bg-[#EFEFEB]" />
      <View className="h-4 w-1/2 animate-pulse bg-[#EFEFEB]" />
      <View className="mt-8 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <View key={i} className="h-11 animate-pulse bg-[#EFEFEB]" />
        ))}
      </View>
    </Frame>
  );
}

function Sentence({
  wide,
  title,
  body,
  action,
}: {
  wide: boolean;
  title: string;
  body: string;
  action: { label: string; onPress: () => void };
}) {
  return (
    <Frame wide={wide} className="items-start gap-3 py-16">
      <Text
        accessibilityRole="header"
        className={cn(DISPLAY, "text-[40px] leading-[44px] tracking-[-1.6px]")}
      >
        {title}
      </Text>
      <Text
        className={cn(
          BODY,
          "max-w-[520px] text-[15px] leading-6 text-[#5E5E59]",
        )}
      >
        {body}
      </Text>
      <View className="mt-2">
        <OutlineAction label={action.label} onPress={action.onPress} />
      </View>
    </Frame>
  );
}

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const wide = width >= WIDE;
  const { status, product, refetch } = useProduct(id);
  const reduce = useReduceMotion();
  const [sheet, setSheet] = useState<"quote" | "sample" | null>(null);
  const [sent, setSent] = useState<Sent>(null);
  const scrollRef = useRef<ScrollView>(null);
  const actionsY = useRef(0);

  // On wide screens the confirmation sits at the end of the sheet, so bring
  // it into view once a request has gone out.
  const markSent = (next: Exclude<Sent, null>) => {
    setSheet(null);
    setSent(next);
    if (wide)
      scrollRef.current?.scrollTo({
        y: Math.max(0, actionsY.current - 160),
        animated: !reduce,
      });
  };

  const openSibling = (sku: Sku) =>
    router.push({ pathname: "/1_products/[id]", params: { id: sku.id } });
  const toCollections = () => router.replace("/1_products");

  let content: ReactNode;
  if (status === "loading" || (status === "ready" && !product)) {
    content = <ProductSkeleton wide={wide} />;
  } else if (status === "error") {
    content = (
      <Sentence
        wide={wide}
        title="This product didn't load."
        body="Check your connection and try again."
        action={{ label: "Try again", onPress: refetch }}
      />
    );
  } else if (status === "notFound" || !product) {
    content = (
      <Sentence
        wide={wide}
        title="This product is no longer available."
        body="It may have been retired from its line. The collections index has what 512 currently carries."
        action={{ label: "Back to collections", onPress: toCollections }}
      />
    );
  } else {
    const { line, sku, specs, siblings } = product;
    content = (
      <Frame wide={wide} className={wide ? "pt-12" : "pt-8"}>
        <Text
          accessibilityRole="header"
          className={cn(
            DISPLAY,
            wide
              ? "text-[96px] leading-[92px] tracking-[-3.8px]"
              : "text-[60px] leading-[60px] tracking-[-2.4px]",
          )}
        >
          {product.name}
        </Text>
        <Text className={cn(CAPS, "mt-5 text-[#0F0F0F]")}>
          {`${line.brand} · ${line.name} · ${sku.finish} · ${sku.color}`}
        </Text>
        <Text className={cn(CAPS, "mt-2 text-[#5E5E59]")}>
          Example SKU · placeholder values until the catalog connects
        </Text>

        <View className={cn("max-w-[760px]", wide ? "mt-20" : "mt-14")}>
          <SectionHeading title="Specification" />
          <SpecTable specs={specs} wide={wide} />
        </View>

        {siblings.length > 1 ? (
          <View className={cn("max-w-[760px]", wide ? "mt-20" : "mt-14")}>
            <SectionHeading
              title={`In ${line.name}`}
              count={`${siblings.length} items`}
            />
            {siblings.map((s) => (
              <SiblingRow
                key={s.id}
                sku={s}
                current={s.id === sku.id}
                onPress={() => openSibling(s)}
              />
            ))}
          </View>
        ) : null}

        {wide ? (
          <View
            className="mt-20 max-w-[760px]"
            onLayout={(e) => {
              actionsY.current = e.nativeEvent.layout.y;
            }}
          >
            <Actions
              sent={sent}
              wide
              onQuote={() => setSheet("quote")}
              onSample={() => setSheet("sample")}
              onReset={() => setSent(null)}
            />
          </View>
        ) : null}

        <Text
          className={cn(
            BODY,
            "mt-16 max-w-[520px] text-[13px] leading-5 text-[#5E5E59]",
          )}
        >
          {`Sold by the whole ${line.unit.one}. Price and lead time are confirmed by\u00A0512 on every quote.`}
        </Text>
      </Frame>
    );
  }

  return (
    <View className={cn("flex-1 bg-[#FAFAF8]", SELECTION)}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <TopBar wide={wide} />
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: (wide ? 72 : 32) + bottom }}
      >
        {content}
      </ScrollView>
      {!wide && product && status === "ready" ? (
        <View
          className="border-t border-[#DCDCD6] bg-[#FAFAF8] px-5 pt-3"
          style={{ paddingBottom: 12 + bottom }}
        >
          <Actions
            sent={sent}
            wide={false}
            onQuote={() => setSheet("quote")}
            onSample={() => setSheet("sample")}
            onReset={() => setSent(null)}
          />
        </View>
      ) : null}
      {product ? (
        <>
          <QuoteSheet
            key={`quote-${product.sku.id}`}
            open={sheet === "quote"}
            product={product}
            onClose={() => setSheet(null)}
            onSent={(summary) => markSent({ kind: "quote", summary })}
          />
          <SampleSheet
            key={`sample-${product.sku.id}`}
            open={sheet === "sample"}
            product={product}
            onClose={() => setSheet(null)}
            onSent={(summary) => markSent({ kind: "sample", summary })}
          />
        </>
      ) : null}
    </View>
  );
}
