import { Text } from "@/components/ui/text";
import {
    type Material,
    type Room,
    type Unit,
    LINEAR,
    ROOMS,
    emptyLines,
    quantityOn,
    unitLabel,
    updateDrafts,
    useDrafts,
} from "@/data/room-catalog";
import { cn } from "@/lib/utils";
import {
  Redirect,
  Stack,
  useLocalSearchParams,
  usePathname,
  useRouter,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Minus, Plus, X } from "lucide-react-native";
import { type ReactNode, useEffect, useRef, useState } from "react";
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
  selectionColor: "#8A6A3B",
  cursorColor: "#8A6A3B",
  style: Platform.select<object>({
    web: { caretColor: "#8A6A3B" },
    default: {},
  }),
};

// A room type with nothing assigned yet, so the empty state is on the list.
const STAIR: Room = { id: "stair", name: "Stair", materials: [] };
const CATALOG: Room[] = [...ROOMS, STAIR];

const param = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) || "";

const useReduceMotion = () => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (live) setReduce(value);
    });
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

function TopBar({
  wide,
  roomOpen,
  onBack,
  onAllRooms,
}: {
  wide: boolean;
  roomOpen: boolean;
  onBack: () => void;
  onAllRooms: () => void;
}) {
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
          onPress={onBack}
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
        {roomOpen ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="All rooms"
            onPress={onAllRooms}
            className={cn("h-11 justify-center px-2", FOCUS)}
          >
            <Text
              className={cn(
                UI,
                "text-[15px] leading-5 text-[#0F0F0F] underline",
              )}
            >
              All rooms
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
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
  onFocus,
  onBlur,
  focused,
}: {
  value: string;
  unit: Unit;
  onChange: (next: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  focused: boolean;
}) {
  const n = parseInt(value, 10);
  const valid = Number.isInteger(n) && n >= 1;
  const step = (delta: number) =>
    onChange(String(Math.max(1, (valid ? n : 0) + delta)));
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
        onFocus={onFocus}
        onBlur={onBlur}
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
          { borderBottomColor: INK, borderBottomWidth: focused ? 2 : 1 },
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

function OutlineAction({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "h-12 items-center justify-center border px-5",
        disabled ? "border-[#DCDCD6]" : "border-[#0F0F0F] active:opacity-70",
        !disabled && HOVER_BORDER,
        FOCUS,
      )}
    >
      <Text
        className={cn(
          UI,
          "text-[15px] leading-5",
          disabled ? "text-[#5E5E59]" : "text-[#0F0F0F]",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default function SpacesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    room?: string;
    status?: string;
  }>();
  const rawRoom = param(params.room);
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const onRoomRoute = pathname.startsWith("/2_spaces/");
  const roomParam = onRoomRoute ? rawRoom : "";
  const statusParam = param(params.status);
  const { width, height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();
  const wide = width >= WIDE;
  const drafts = useDrafts();
  const scrollRef = useRef<ScrollView>(null);

  const [adding, setAdding] = useState<Material | null>(null);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [quantityError, setQuantityError] = useState<string | null>(null);
  const [quantityFocused, setQuantityFocused] = useState(false);
  const [project, setProject] = useState("");
  const [projectError, setProjectError] = useState<string | null>(null);
  const [projectFocused, setProjectFocused] = useState(false);

  const waiting = statusParam === "loading";
  const failed = statusParam === "error";
  const room = CATALOG.find((item) => item.id === roomParam) ?? null;
  const missing = !!roomParam && !waiting && !failed && !room;
  const roomOpen = !!room || missing;

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [roomParam, statusParam]);

  const showList = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/2_spaces");
  };
  const leave = () => {
    if (roomOpen) {
      showList();
      return;
    }
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const closeAdd = () => {
    setAdding(null);
    setChosenId(null);
    setQuantityError(null);
    setProjectError(null);
    setProject("");
    setQuantityFocused(false);
    setProjectFocused(false);
  };

  const openAdd = (item: Material) => {
    setAdding(item);
    setChosenId(null);
    setQuantity("1");
    setQuantityError(null);
    setProject("");
    setProjectError(null);
  };

  const chooseQuote = (id: string) => {
    setChosenId(id);
    setProjectError(null);
    if (!room || !adding || id === "new") {
      setQuantity("1");
      return;
    }
    const draft = drafts.find((item) => item.id === id);
    const existing = draft ? quantityOn(draft, room.id, adding.id) : undefined;
    setQuantity(existing ? String(existing) : "1");
    setQuantityError(null);
  };

  const saveLine = () => {
    if (!room || !adding) return;
    const n = parseInt(quantity, 10);
    if (!Number.isInteger(n) || n < 1) {
      setQuantityError(`Enter a whole number of ${adding.unit.many}.`);
      return;
    }
    if (!chosenId) return;
    const materialId = adding.id;
    const roomId = room.id;

    if (chosenId === "new") {
      const name = project.trim();
      if (!name) {
        setProjectError("Name the project or job this draft is for.");
        return;
      }
      const id = `draft-${Date.now()}`;
      updateDrafts((current) => [
        ...current,
        {
          id,
          project: name,
          zohoNumber: "",
          lines: {
            ...emptyLines(),
            [roomId]: [{ materialId, quantity: n }],
          },
        },
      ]);
      closeAdd();
      return;
    }

    updateDrafts((current) =>
      current.map((item) => {
        if (item.id !== chosenId) return item;
        const existing = item.lines[roomId] ?? [];
        const next = existing.some((line) => line.materialId === materialId)
          ? existing.map((line) =>
              line.materialId === materialId ? { ...line, quantity: n } : line,
            )
          : [...existing, { materialId, quantity: n }];
        return { ...item, lines: { ...item.lines, [roomId]: next } };
      }),
    );
    closeAdd();
  };

  const removeLine = () => {
    if (!room || !adding || !chosenId || chosenId === "new") return;
    const materialId = adding.id;
    const roomId = room.id;
    updateDrafts((current) =>
      current.map((item) => {
        if (item.id !== chosenId) return item;
        return {
          ...item,
          lines: {
            ...item.lines,
            [roomId]: (item.lines[roomId] ?? []).filter(
              (line) => line.materialId !== materialId,
            ),
          },
        };
      }),
    );
    closeAdd();
  };

  const barHeight = 56 + top;
  const nameBlock = wide ? 248 : 200;
  const plateHeight = Math.max(280, height - barHeight - bottom - nameBlock);
  const chosen = drafts.find((item) => item.id === chosenId) ?? null;
  const alreadyFiled =
    !!room && !!adding && !!chosen
      ? quantityOn(chosen, room.id, adding.id)
      : undefined;

  if (!onRoomRoute && rawRoom) {
    return <Redirect href={`/2_spaces/${rawRoom}`} />;
  }

  const frame = cn("w-full max-w-[760px] self-center", wide ? "px-10" : "px-5");

  return (
    <View
      className={cn("flex-1 bg-[#FAFAF8]", SELECTION)}
      style={{
        flex: 1,
        height: Platform.OS === "web" ? "100%" : undefined,
      }}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <TopBar
        wide={wide}
        roomOpen={roomOpen}
        onBack={leave}
        onAllRooms={showList}
      />
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 48 + bottom }}
        style={
          Platform.OS === "web"
            ? ({ scrollbarColor: "#5E5E59 #FAFAF8" } as never)
            : undefined
        }
      >
        {waiting ? (
          <View className={cn(frame, wide ? "pt-16" : "pt-10")}>
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                wide
                  ? "text-[72px] leading-[72px] tracking-[-2.8px]"
                  : "text-[48px] leading-[48px] tracking-[-1.8px]",
              )}
            >
              Rooms
            </Text>
            <Text
              className={cn(BODY, "mt-6 text-[15px] leading-6 text-[#5E5E59]")}
            >
              Loading rooms.
            </Text>
          </View>
        ) : failed ? (
          <View className={cn(frame, wide ? "pt-16" : "pt-10")}>
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                wide
                  ? "text-[72px] leading-[72px] tracking-[-2.8px]"
                  : "text-[48px] leading-[48px] tracking-[-1.8px]",
              )}
            >
              Rooms
            </Text>
            <Text
              className={cn(
                BODY,
                "mt-6 max-w-[40ch] text-[15px] leading-6 text-[#0F0F0F]",
              )}
            >
              The rooms did not load.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.setParams({ status: "" })}
              className={cn(
                "mt-8 h-12 items-center justify-center self-start border border-[#0F0F0F] px-5 active:opacity-70",
                HOVER_BORDER,
                FOCUS,
              )}
            >
              <Text className={cn(UI, "text-[15px] leading-5 text-[#0F0F0F]")}>
                Try again
              </Text>
            </Pressable>
          </View>
        ) : missing ? (
          <View className={cn(frame, wide ? "pt-16" : "pt-10")}>
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                wide
                  ? "text-[72px] leading-[72px] tracking-[-2.8px]"
                  : "text-[48px] leading-[48px] tracking-[-1.8px]",
              )}
            >
              Rooms
            </Text>
            <Text
              className={cn(
                BODY,
                "mt-6 max-w-[40ch] text-[15px] leading-6 text-[#0F0F0F]",
              )}
            >
              That room is not in the catalog.
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="All rooms"
              onPress={showList}
              className={cn("mt-6 min-h-11 justify-center self-start", FOCUS)}
            >
              <Text
                className={cn(
                  UI,
                  "text-[15px] leading-5 text-[#0F0F0F] underline",
                )}
              >
                All rooms
              </Text>
            </Pressable>
          </View>
        ) : room ? (
          <View className="w-full max-w-[1360px] self-center">
            <View
              accessibilityLabel={`Example ${room.name.toLowerCase()} install, placeholder until photographed`}
              className="bg-[#EFEFEB]"
              style={{ height: plateHeight }}
            />
            <View className={wide ? "px-8" : "px-5"}>
              <Text
                accessibilityRole="header"
                className={cn(
                  DISPLAY,
                  wide
                    ? "mt-10 text-[96px] leading-[92px] tracking-[-3.8px]"
                    : "mt-8 text-[64px] leading-[64px] tracking-[-2.4px]",
                )}
              >
                {room.name}
              </Text>
              <Text className={cn(CAPS, "mt-3 text-[#5E5E59]")}>
                Example install · placeholder until photographed
              </Text>
              {room.materials.length === 0 ? (
                <Text
                  className={cn(
                    BODY,
                    "mt-8 max-w-[36ch] text-[15px] leading-6 text-[#0F0F0F]",
                  )}
                >
                  No collections in this room yet.
                </Text>
              ) : (
                <>
                  <Text
                    className={cn(
                      BODY,
                      "mt-4 text-[24px] leading-7 text-[#5E5E59]",
                    )}
                  >
                    Collections follow.
                  </Text>
                  <View className="mt-16">
                    {room.materials.map((item) => {
                      const placed = drafts.flatMap((draft) => {
                        const quantity = quantityOn(draft, room.id, item.id);
                        return quantity
                          ? [
                              {
                                id: draft.id,
                                project: draft.project,
                                quantity,
                              },
                            ]
                          : [];
                      });
                      return (
                        <View
                          key={item.id}
                          className="flex-row items-center border-b border-[#DCDCD6] py-4"
                        >
                          <View className="min-w-0 flex-1">
                            <Text
                              className={cn(
                                UI,
                                "text-[15px] leading-5 text-[#0F0F0F]",
                              )}
                            >
                              {item.name}
                            </Text>
                            <Text
                              className={cn(
                                MONO,
                                "mt-1 text-[13px] leading-5 text-[#5E5E59]",
                              )}
                            >
                              {`${item.format} · ${item.finish}`}
                            </Text>
                            {placed.map((place) => (
                              <View
                                key={place.id}
                                className="mt-1 flex-row flex-wrap items-baseline"
                              >
                                <Text
                                  className={cn(
                                    MONO,
                                    "text-[13px] leading-5 text-[#8A6A3B]",
                                  )}
                                >
                                  {`${place.quantity} ${unitLabel(item.unit, place.quantity)}`}
                                </Text>
                                <Text
                                  className={cn(
                                    UI,
                                    "text-[13px] leading-5 text-[#5E5E59]",
                                  )}
                                >
                                  {` · ${place.project}`}
                                </Text>
                              </View>
                            ))}
                          </View>
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Add ${item.name} to a quote`}
                            onPress={() => openAdd(item)}
                            className={cn(
                              "group h-11 min-w-11 items-center justify-center px-2",
                              FOCUS,
                            )}
                          >
                            <Text
                              className={cn(
                                UI,
                                "text-[15px] leading-5 text-[#0F0F0F]",
                                HOVER_BRONZE,
                              )}
                            >
                              Add
                            </Text>
                          </Pressable>
                        </View>
                      );
                    })}
                  </View>
                </>
              )}
            </View>
          </View>
        ) : (
          <View className={cn(frame, wide ? "pt-16" : "pt-10")}>
            <Text
              accessibilityRole="header"
              className={cn(
                DISPLAY,
                wide
                  ? "text-[72px] leading-[72px] tracking-[-2.8px]"
                  : "text-[48px] leading-[48px] tracking-[-1.8px]",
              )}
            >
              Rooms
            </Text>
            <View className="mt-10">
              {CATALOG.map((item) => {
                const count = item.materials.length;
                const countText =
                  count === 0
                    ? "No collections"
                    : count === 1
                      ? "1 collection"
                      : `${count} collections`;
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${item.name}, ${countText}`}
                    onPress={() => router.push(`/2_spaces/${item.id}`)}
                    className={cn(
                      "group min-h-[64px] flex-row items-center justify-between border-b border-[#DCDCD6]",
                      FOCUS,
                    )}
                  >
                    <Text
                      className={cn(
                        UI,
                        "text-[15px] leading-5 text-[#0F0F0F]",
                        HOVER_BRONZE,
                      )}
                    >
                      {item.name}
                    </Text>
                    <Text
                      className={cn(
                        count === 0 ? BODY : MONO,
                        "text-[13px] leading-5 text-[#5E5E59]",
                      )}
                    >
                      {countText}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      {adding && room ? (
        <Sheet
          open
          title={adding.name}
          onClose={closeAdd}
          action={
            <View className="gap-3">
              <OutlineAction
                label={
                  !chosenId
                    ? "Choose a quote"
                    : alreadyFiled
                      ? "Update quantity"
                      : `Add to ${room.name}`
                }
                disabled={!chosenId}
                onPress={saveLine}
              />
              {alreadyFiled ? (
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
                    {`Remove from ${room.name}`}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          }
        >
          <Text className={cn(CAPS, "text-[#5E5E59]")}>
            {`${adding.format} · ${adding.finish} · ${room.name}`}
          </Text>
          <View>
            <Text className={cn(CAPS, "text-[#0F0F0F]")}>Quote</Text>
            <View className="mt-2">
              {drafts.map((item) => {
                const selected = chosenId === item.id;
                const filed = quantityOn(item, room.id, adding.id);
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => chooseQuote(item.id)}
                    className={cn(
                      "min-h-[60px] justify-center border-b border-[#DCDCD6]",
                      FOCUS,
                    )}
                  >
                    <View className="self-start">
                      <Text
                        className={cn(
                          UI,
                          "text-[15px] leading-5 text-[#0F0F0F]",
                          selected && "border-b-2 border-[#8A6A3B] pb-0.5",
                        )}
                      >
                        {item.project}
                      </Text>
                    </View>
                    <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
                      {filed
                        ? `${filed} ${unitLabel(adding.unit, filed)}`
                        : item.zohoNumber || "No Zoho number yet"}
                    </Text>
                  </Pressable>
                );
              })}
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: chosenId === "new" }}
                onPress={() => chooseQuote("new")}
                className={cn(
                  "min-h-[60px] justify-center border-b border-[#DCDCD6]",
                  FOCUS,
                )}
              >
                <View className="self-start">
                  <Text
                    className={cn(
                      UI,
                      "text-[15px] leading-5 text-[#0F0F0F]",
                      chosenId === "new" &&
                        "border-b-2 border-[#8A6A3B] pb-0.5",
                    )}
                  >
                    New draft
                  </Text>
                </View>
                <Text className={cn(CAPS, "mt-1 text-[#5E5E59]")}>
                  The Zoho number comes later
                </Text>
              </Pressable>
            </View>
            {chosenId === "new" ? (
              <View className="mt-6">
                <Text className={cn(CAPS, "text-[#0F0F0F]")}>
                  Project or job
                </Text>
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
                ) : (
                  <Text
                    className={cn(
                      BODY,
                      "mt-2 text-[13px] leading-5 text-[#5E5E59]",
                    )}
                  >
                    The Zoho number is entered when you have it. Example only.
                  </Text>
                )}
              </View>
            ) : null}
          </View>
          <View>
            <Text className={cn(CAPS, "text-[#0F0F0F]")}>Quantity</Text>
            <View className="mt-2">
              <QuantityStepper
                value={quantity}
                unit={adding.unit}
                focused={quantityFocused}
                onFocus={() => setQuantityFocused(true)}
                onBlur={() => setQuantityFocused(false)}
                onChange={(next) => {
                  setQuantity(next);
                  if (quantityError) setQuantityError(null);
                }}
              />
            </View>
            <Text
              className={cn(BODY, "mt-2 text-[13px] leading-5 text-[#5E5E59]")}
            >
              {adding.unit === LINEAR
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
    </View>
  );
}
