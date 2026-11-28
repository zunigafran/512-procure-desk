import { Text } from "@/components/ui/text";
import {
  type Material,
  type Room,
  type Unit,
  LINEAR,
  ROOMS,
  emptyLines,
  materialIn,
  soldAs,
  unitLabel,
  updateDrafts,
  useDrafts,
} from "@/data/room-catalog";
import { cn } from "@/lib/utils";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Minus, Plus, Search, X } from "lucide-react-native";
import { type ReactNode, useEffect, useState } from "react";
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
const INPUT_INK = {
  selectionColor: BRONZE,
  cursorColor: BRONZE,
  style: Platform.select<object>({ web: { caretColor: BRONZE }, default: {} }),
};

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
        wide ? "max-w-[760px] px-10" : "max-w-[760px] px-5",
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

function OutlineAction({
  label,
  onPress,
  className,
}: {
  label: string;
  onPress: () => void;
  className?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn(
        "h-12 items-center justify-center border border-[#0F0F0F] px-5 active:opacity-70",
        HOVER_BORDER,
        FOCUS,
        className,
      )}
    >
      <Text className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}>
        {label}
      </Text>
    </Pressable>
  );
}

function Sheet({
  open,
  title,
  onClose,
  children,
  action,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  action?: ReactNode;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const reduce = useReduceMotion();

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
              accessibilityLabel={`Close ${title}`}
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
            {children}
          </ScrollView>
          {action ? (
            <View
              className="border-t border-[#DCDCD6] px-5 pt-3"
              style={{ paddingBottom: 12 + bottom }}
            >
              {action}
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

function QuantityStepper({
  value,
  unit,
  onChange,
}: {
  value: string;
  unit: Unit;
  onChange: (next: string) => void;
}) {
  const n = parseInt(value, 10);
  const valid = Number.isInteger(n) && n >= 1;
  const step = (d: number) =>
    onChange(String(Math.max(1, (valid ? n : 0) + d)));
  const button = cn(
    "size-11 items-center justify-center border border-[#0F0F0F] active:opacity-60",
    HOVER_BORDER,
    FOCUS,
  );

  return (
    <View className="flex-row items-center">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Fewer ${unit.many}`}
        onPress={() => step(-1)}
        className={button}
      >
        <Minus color={INK} size={18} strokeWidth={1.25} />
      </Pressable>
      <TextInput
        accessibilityLabel={`Quantity in ${unit.many}`}
        value={value}
        onChangeText={(text) =>
          onChange(text.replace(/[^0-9]/g, "").slice(0, 5))
        }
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
          { borderBottomColor: INK, borderBottomWidth: 1 },
        ]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`More ${unit.many}`}
        onPress={() => step(1)}
        className={button}
      >
        <Plus color={INK} size={18} strokeWidth={1.25} />
      </Pressable>
      <Text className={cn(UI, "ml-4 text-[15px] leading-5 text-[#0F0F0F]")}>
        {valid && n === 1 ? unit.one : unit.many}
      </Text>
    </View>
  );
}

export default function SpacesScreen() {
  const { width } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const wide = width >= WIDE;
  const drafts = useDrafts();
  const [currentId, setCurrentId] = useState("travis");
  const [roomId, setRoomId] = useState<string | null>(null);
  const [quantityRoomId, setQuantityRoomId] = useState<string | null>(null);
  const [quantityFor, setQuantityFor] = useState<Material | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [quantityError, setQuantityError] = useState<string | null>(null);
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [starting, setStarting] = useState(false);
  const [project, setProject] = useState("");
  const [projectError, setProjectError] = useState<string | null>(null);
  const [zohoOpen, setZohoOpen] = useState(false);
  const [zohoDraft, setZohoDraft] = useState("");
  const [zohoFocused, setZohoFocused] = useState(false);
  const [projectFocused, setProjectFocused] = useState(false);

  const draft = drafts.find((item) => item.id === currentId) ?? drafts[0];
  const room = ROOMS.find((item) => item.id === roomId) ?? null;
  const quantityRoom = ROOMS.find((item) => item.id === quantityRoomId) ?? null;

  const closeQuantity = () => {
    setQuantityFor(null);
    setQuantityRoomId(null);
    setQuantityError(null);
  };

  const saveLine = () => {
    if (!draft || !quantityRoom || !quantityFor) return;
    const n = parseInt(quantity, 10);
    if (!Number.isInteger(n) || n < 1) {
      setQuantityError(`Enter a whole number of ${quantityFor.unit.many}.`);
      return;
    }
    const materialId = quantityFor.id;
    const targetId = quantityRoom.id;
    updateDrafts((current) =>
      current.map((item) => {
        if (item.id !== draft.id) return item;
        const existing = item.lines[targetId] ?? [];
        const next = existing.some((line) => line.materialId === materialId)
          ? existing.map((line) =>
              line.materialId === materialId ? { ...line, quantity: n } : line,
            )
          : [...existing, { materialId, quantity: n }];
        return { ...item, lines: { ...item.lines, [targetId]: next } };
      }),
    );
    closeQuantity();
  };

  const removeLine = () => {
    if (!draft || !quantityRoom || !quantityFor) return;
    const materialId = quantityFor.id;
    const targetId = quantityRoom.id;
    updateDrafts((current) =>
      current.map((item) => {
        if (item.id !== draft.id) return item;
        return {
          ...item,
          lines: {
            ...item.lines,
            [targetId]: (item.lines[targetId] ?? []).filter(
              (line) => line.materialId !== materialId,
            ),
          },
        };
      }),
    );
    closeQuantity();
  };

  const openQuantity = (target: Room, item: Material) => {
    const existing = draft.lines[target.id]?.find(
      (line) => line.materialId === item.id,
    );
    setQuantity(existing ? String(existing.quantity) : "1");
    setQuantityError(null);
    setQuantityRoomId(target.id);
    setQuantityFor(item);
  };

  const startDraft = () => {
    const name = project.trim();
    if (!name) {
      setProjectError("Name the project or job this draft is for.");
      return;
    }
    const id = `draft-${Date.now()}`;
    updateDrafts((current) => [
      ...current,
      { id, project: name, zohoNumber: "", lines: emptyLines() },
    ]);
    setCurrentId(id);
    setProject("");
    setProjectError(null);
    setStarting(false);
    setDraftsOpen(false);
    setRoomId(null);
  };

  const saveZoho = () => {
    updateDrafts((current) =>
      current.map((item) =>
        item.id === draft.id ? { ...item, zohoNumber: zohoDraft.trim() } : item,
      ),
    );
    setZohoOpen(false);
  };

  return (
    <View className={cn("flex-1 bg-[#FAFAF8]", SELECTION)}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <TopBar wide={wide} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          width: "100%",
          alignItems: "center",
          paddingBottom: 72 + bottom,
        }}
      >
        {room ? (
          <Frame wide={wide} className={wide ? "pt-12" : "pt-8"}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to draft"
              onPress={() => setRoomId(null)}
              className={cn("min-h-11 justify-center self-start", FOCUS)}
            >
              <Text
                className={cn(
                  UI,
                  "text-[15px] leading-5 text-[#0F0F0F] underline",
                )}
              >
                Draft
              </Text>
            </Pressable>
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                wide
                  ? "mt-4 text-[96px] leading-[92px] tracking-[-3.8px]"
                  : "mt-3 text-[60px] leading-[60px] tracking-[-2.4px]",
              )}
            >
              {room.name}
            </Text>
            <View className="mt-8 h-[180px] bg-[#EFEFEB]" />
            <Text className={cn(CAPS, "mt-3 text-[#5E5E59]")}>
              Example install · placeholder until photographed
            </Text>
            <View className="mt-10 border-b border-[#0F0F0F] pb-3">
              <Text
                accessibilityRole="header"
                aria-level={2}
                className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}
              >
                In this room
              </Text>
            </View>
            {room.materials.map((item) => {
              const filed = draft.lines[room.id]?.find(
                (line) => line.materialId === item.id,
              );
              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name}, ${item.format}. ${
                    filed
                      ? `${filed.quantity} ${unitLabel(item.unit, filed.quantity)} on the draft`
                      : "Set a quantity to add it"
                  }`}
                  onPress={() => openQuantity(room, item)}
                  className={cn(
                    "group min-h-[60px] flex-row items-center border-b border-[#DCDCD6] py-3",
                    FOCUS,
                  )}
                >
                  <View className="flex-1">
                    <View className="self-start">
                      <Text
                        className={cn(
                          UI,
                          "text-[15px] leading-5 text-[#0F0F0F]",
                          HOVER_BRONZE,
                          filed && "border-b-2 border-[#8A6A3B] pb-0.5",
                        )}
                      >
                        {item.name}
                      </Text>
                    </View>
                    <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
                      {`${item.format} · ${item.finish}`}
                    </Text>
                  </View>
                  <Text
                    className={cn(
                      MONO,
                      "text-[15px] leading-5",
                      filed ? "text-[#8A6A3B]" : "text-[#5E5E59]",
                    )}
                  >
                    {filed
                      ? `${filed.quantity} ${unitLabel(item.unit, filed.quantity)}`
                      : "Add"}
                  </Text>
                </Pressable>
              );
            })}
          </Frame>
        ) : (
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
              Draft
            </Text>
            <Text className={cn(CAPS, "mt-5 text-[#5E5E59]")}>
              {draft.zohoNumber
                ? `Example · ${soldAs(draft)}`
                : `No Zoho number yet · example · ${soldAs(draft)}`}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                draft.zohoNumber
                  ? `Zoho quote number ${draft.zohoNumber}. Change it.`
                  : "Enter the Zoho quote number"
              }
              onPress={() => {
                setZohoDraft(draft.zohoNumber);
                setZohoOpen(true);
              }}
              className={cn("min-h-11 justify-center self-start", FOCUS)}
            >
              <Text
                className={cn(
                  UI,
                  "text-[15px] leading-5 text-[#0F0F0F] underline",
                )}
              >
                {draft.zohoNumber || "Enter Zoho number"}
              </Text>
            </Pressable>
            <View className="mt-1 flex-row items-center justify-between gap-4">
              <Text
                numberOfLines={1}
                className={cn(
                  BODY,
                  "flex-1 text-[15px] leading-5 text-[#5E5E59]",
                )}
              >
                {`For ${draft.project}`}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Switch draft"
                onPress={() => {
                  setStarting(false);
                  setDraftsOpen(true);
                }}
                className={cn("min-h-11 justify-center", FOCUS)}
              >
                <Text
                  className={cn(
                    UI,
                    "text-[15px] leading-5 text-[#0F0F0F] underline",
                  )}
                >
                  Switch draft
                </Text>
              </Pressable>
            </View>

            {ROOMS.map((item) => {
              const lines = draft.lines[item.id] ?? [];
              const count =
                lines.length === 0
                  ? "Empty"
                  : `${lines.length} ${lines.length === 1 ? "item" : "items"}`;
              return (
                <View key={item.id} className="mt-10">
                  <View className="flex-row items-end justify-between border-b border-[#0F0F0F] pb-3">
                    <Text
                      accessibilityRole="header"
                      aria-level={2}
                      className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}
                    >
                      {item.name}
                    </Text>
                    <Text
                      className={cn(
                        lines.length === 0 ? BODY : MONO,
                        "text-[13px] leading-5 text-[#5E5E59]",
                      )}
                    >
                      {count}
                    </Text>
                  </View>
                  {lines.map((line) => {
                    const filed = materialIn(item, line.materialId);
                    if (!filed) return null;
                    return (
                      <Pressable
                        key={line.materialId}
                        accessibilityRole="button"
                        accessibilityLabel={`${filed.name}, ${line.quantity} ${unitLabel(filed.unit, line.quantity)}. Change quantity.`}
                        onPress={() => openQuantity(item, filed)}
                        className={cn(
                          "min-h-11 flex-row items-center justify-between border-b border-[#DCDCD6] py-3",
                          FOCUS,
                        )}
                      >
                        <View className="min-w-0 flex-1 flex-row items-baseline gap-3">
                          <Text
                            className={cn(
                              UI,
                              "text-[15px] leading-5 text-[#0F0F0F]",
                            )}
                          >
                            {filed.name}
                          </Text>
                          <Text
                            className={cn(
                              MONO,
                              "text-[13px] leading-5 text-[#0F0F0F]",
                            )}
                          >
                            {filed.format}
                          </Text>
                        </View>
                        <Text
                          className={cn(
                            MONO,
                            "text-[13px] leading-5 text-[#0F0F0F]",
                          )}
                        >
                          {`${line.quantity} ${unitLabel(filed.unit, line.quantity)}`}
                        </Text>
                      </Pressable>
                    );
                  })}
                  {lines.length > 0 ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Add from ${item.name}`}
                      onPress={() => setRoomId(item.id)}
                      className={cn(
                        "mt-4 h-11 items-center justify-center self-start border border-[#0F0F0F] px-4",
                        HOVER_BORDER,
                        FOCUS,
                      )}
                    >
                      <Text
                        className={cn(
                          UI,
                          "text-[15px] leading-5 text-[#0F0F0F]",
                        )}
                      >
                        {`Add from ${item.name}`}
                      </Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Add from ${item.name}`}
                      onPress={() => setRoomId(item.id)}
                      className={cn(
                        "min-h-11 justify-center border-b border-[#DCDCD6]",
                        FOCUS,
                      )}
                    >
                      <Text
                        className={cn(
                          BODY,
                          "text-[15px] leading-5 text-[#5E5E59]",
                        )}
                      >
                        {`Add from ${item.name}`}
                      </Text>
                    </Pressable>
                  )}
                </View>
              );
            })}
          </Frame>
        )}
      </ScrollView>

      {quantityFor && quantityRoom ? (
        <Sheet
          open
          title={quantityFor.name}
          onClose={closeQuantity}
          action={
            <View className="gap-3">
              <OutlineAction
                label={
                  draft.lines[quantityRoom.id]?.some(
                    (line) => line.materialId === quantityFor.id,
                  )
                    ? "Update quantity"
                    : `Add to ${quantityRoom.name}`
                }
                onPress={saveLine}
              />
              {draft.lines[quantityRoom.id]?.some(
                (line) => line.materialId === quantityFor.id,
              ) ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={removeLine}
                  className={cn("min-h-11 items-center justify-center", FOCUS)}
                >
                  <Text
                    className={cn(
                      UI,
                      "text-[15px] leading-5 text-[#0F0F0F] underline",
                    )}
                  >
                    {`Remove from ${quantityRoom.name}`}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          }
        >
          <Text className={cn(CAPS, "text-[#5E5E59]")}>
            {`${quantityFor.format} · ${quantityFor.finish} · ${quantityRoom.name}`}
          </Text>
          <View>
            <Text className={cn(CAPS, "text-[#0F0F0F]")}>Quantity</Text>
            <View className="mt-2">
              <QuantityStepper
                value={quantity}
                unit={quantityFor.unit}
                onChange={(next) => {
                  setQuantity(next);
                  if (quantityError) setQuantityError(null);
                }}
              />
            </View>
            <Text
              className={cn(BODY, "mt-2 text-[13px] leading-5 text-[#5E5E59]")}
            >
              {quantityFor.unit === LINEAR
                ? "Sold by the linear foot. Example figures."
                : "Sold by the whole box. Example figures."}
            </Text>
            {quantityError ? (
              <Text
                accessibilityLiveRegion="polite"
                className={cn(
                  BODY,
                  "mt-2 text-[13px] leading-5 text-[#0F0F0F]",
                )}
              >
                {quantityError}
              </Text>
            ) : null}
          </View>
        </Sheet>
      ) : null}

      <Sheet
        open={draftsOpen}
        title={starting ? "New draft" : "Drafts"}
        onClose={() => {
          setDraftsOpen(false);
          setStarting(false);
          setProjectError(null);
          setProjectFocused(false);
        }}
        action={
          starting ? (
            <OutlineAction label="Start draft" onPress={startDraft} />
          ) : (
            <OutlineAction
              label="Start a draft"
              onPress={() => {
                setProject("");
                setProjectError(null);
                setStarting(true);
              }}
            />
          )
        }
      >
        {starting ? (
          <View>
            <Text className={cn(CAPS, "text-[#0F0F0F]")}>Project or job</Text>
            <TextInput
              accessibilityLabel="Project or job"
              value={project}
              onChangeText={(text) => {
                setProject(text);
                if (projectError) setProjectError(null);
              }}
              onFocus={() => setProjectFocused(true)}
              onBlur={() => setProjectFocused(false)}
              placeholder="Address or job name"
              placeholderTextColor={QUIET}
              selectionColor={INPUT_INK.selectionColor}
              cursorColor={INPUT_INK.cursorColor}
              className={cn(
                BODY,
                "mt-1 h-11 text-[16px] leading-6 text-[#0F0F0F]",
                Platform.select({ web: "outline-none" }),
              )}
              style={[
                INPUT_INK.style,
                {
                  borderBottomColor: INK,
                  borderBottomWidth: projectError || projectFocused ? 2 : 1,
                },
              ]}
            />
            {projectError ? (
              <Text
                accessibilityLiveRegion="polite"
                className={cn(
                  BODY,
                  "mt-2 text-[13px] leading-5 text-[#0F0F0F]",
                )}
              >
                {projectError}
              </Text>
            ) : null}
            <Text className={cn(BODY, "text-[13px] leading-5 text-[#5E5E59]")}>
              The Zoho number is entered when you have it. Example only.
            </Text>
          </View>
        ) : (
          <View>
            {drafts.map((item) => {
              const current = item.id === draft.id;
              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: current }}
                  disabled={current}
                  onPress={() => {
                    setCurrentId(item.id);
                    setRoomId(null);
                    setDraftsOpen(false);
                  }}
                  className={cn(
                    "min-h-[60px] justify-center border-b border-[#DCDCD6]",
                    FOCUS,
                  )}
                >
                  <View className="self-start">
                    <Text
                      className={cn(
                        UI,
                        "text-[15px] leading-5",
                        current ? "text-[#0F0F0F]" : "text-[#5E5E59]",
                        current && "border-b-2 border-[#8A6A3B] pb-0.5",
                      )}
                    >
                      {item.project}
                    </Text>
                  </View>
                  <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
                    {item.zohoNumber || "No Zoho number yet"}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </Sheet>

      <Sheet
        open={zohoOpen}
        title="Zoho number"
        onClose={() => {
          setZohoOpen(false);
          setZohoFocused(false);
        }}
        action={<OutlineAction label="Save number" onPress={saveZoho} />}
      >
        <View>
          <Text className={cn(CAPS, "text-[#0F0F0F]")}>Quote number</Text>
          <TextInput
            accessibilityLabel="Zoho quote number"
            value={zohoDraft}
            onChangeText={setZohoDraft}
            onFocus={() => setZohoFocused(true)}
            onBlur={() => setZohoFocused(false)}
            placeholder="From Zoho"
            placeholderTextColor={QUIET}
            autoCapitalize="characters"
            selectionColor={INPUT_INK.selectionColor}
            cursorColor={INPUT_INK.cursorColor}
            className={cn(
              MONO,
              "mt-1 h-11 text-[16px] leading-6 text-[#0F0F0F]",
              Platform.select({ web: "outline-none" }),
            )}
            style={[
              INPUT_INK.style,
              {
                borderBottomColor: INK,
                borderBottomWidth: zohoFocused ? 2 : 1,
              },
            ]}
          />
          <Text
            className={cn(BODY, "mt-3 text-[13px] leading-5 text-[#5E5E59]")}
          >
            Zoho generates this number. Enter it by hand until the connection
            replaces this field. The app does not create one.
          </Text>
        </View>
      </Sheet>
    </View>
  );
}
