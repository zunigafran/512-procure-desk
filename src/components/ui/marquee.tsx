import { cn } from "@/lib/utils";
import { LinearGradient } from "expo-linear-gradient";
import * as React from "react";
import {
  Platform,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type ViewProps,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useReducedMotion,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

type Side = "start" | "end" | "top" | "bottom";

type MarqueeContextValue = {
  vertical: boolean;
  side: Side;
  spacing: number;
  autoFill: boolean;
  paused: boolean;
  setPaused: (paused: boolean) => void;
  pauseOnInteraction: boolean;
  offset: SharedValue<number>;
  copyLength: SharedValue<number>;
  viewportLength: number;
  setViewportLength: (length: number) => void;
};

const MarqueeContext = React.createContext<MarqueeContextValue | null>(null);

function useMarqueeContext() {
  const context = React.useContext(MarqueeContext);
  if (!context) {
    throw new Error("Marquee parts must be used within <Marquee />");
  }
  return context;
}

type MarqueeProps = ViewProps & {
  className?: string;
  side?: Side;
  reverse?: boolean;
  speed?: number;
  spacing?: number;
  autoFill?: boolean;
  delay?: number;
  loopCount?: number;
  paused?: boolean;
  defaultPaused?: boolean;
  pauseOnInteraction?: boolean;
  onPauseChange?: (details: { paused: boolean }) => void;
  onLoopComplete?: () => void;
  onComplete?: () => void;
};

function Marquee({
  className,
  side: sideProp = "start",
  reverse = false,
  speed = 50,
  spacing = 16,
  autoFill = false,
  delay = 0,
  loopCount = 0,
  paused: pausedProp,
  defaultPaused = false,
  pauseOnInteraction = false,
  onPauseChange,
  onLoopComplete,
  onComplete,
  children,
  ...props
}: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const [pausedState, setPausedState] = React.useState(defaultPaused);
  const [done, setDone] = React.useState(false);
  const [viewportLength, setViewportLength] = React.useState(0);
  const paused = pausedProp ?? pausedState;

  const vertical = sideProp === "top" || sideProp === "bottom";
  const flipped: Record<Side, Side> = {
    start: "end",
    end: "start",
    top: "bottom",
    bottom: "top",
  };
  const side = reverse ? flipped[sideProp] : sideProp;

  const offset = useSharedValue(0);
  const copyLength = useSharedValue(0);
  const elapsed = useSharedValue(0);
  const loops = useSharedValue(0);

  const setPaused = React.useCallback(
    (next: boolean) => {
      if (pausedProp === undefined) setPausedState(next);
      onPauseChange?.({ paused: next });
    },
    [pausedProp, onPauseChange],
  );

  const loopDone = React.useCallback(() => onLoopComplete?.(), [onLoopComplete]);
  const finished = React.useCallback(() => {
    setDone(true);
    onComplete?.();
  }, [onComplete]);

  const frame = useFrameCallback((info) => {
    const length = copyLength.value;
    if (length <= 0) return;
    const dt = info.timeSincePreviousFrame ?? 0;
    elapsed.value += dt;
    if (elapsed.value < delay * 1000) return;

    const next = offset.value + (speed * dt) / 1000;
    if (next < length) {
      offset.value = next;
      return;
    }

    loops.value += 1;
    scheduleOnRN(loopDone);
    if (loopCount > 0 && loops.value >= loopCount) {
      offset.value = 0;
      scheduleOnRN(finished);
      return;
    }
    offset.value = next - length;
  }, false);

  const running = !paused && !done && !reduceMotion && speed > 0;

  React.useEffect(() => {
    frame.setActive(running);
  }, [frame, running]);

  return (
    <MarqueeContext.Provider
      value={{
        vertical,
        side,
        spacing,
        autoFill,
        paused,
        setPaused,
        pauseOnInteraction,
        offset,
        copyLength,
        viewportLength,
        setViewportLength,
      }}
    >
      <View
        className={cn("relative overflow-hidden", className)}
        {...props}
      >
        {children}
      </View>
    </MarqueeContext.Provider>
  );
}

function MarqueeView({
  className,
  onLayout,
  children,
  ...props
}: ViewProps & { className?: string }) {
  const { vertical, setViewportLength, pauseOnInteraction, setPaused } =
    useMarqueeContext();

  const interaction = pauseOnInteraction
    ? Platform.OS === "web"
      ? {
          onPointerEnter: () => setPaused(true),
          onPointerLeave: () => setPaused(false),
        }
      : {
          onTouchStart: () => setPaused(true),
          onTouchEnd: () => setPaused(false),
          onTouchCancel: () => setPaused(false),
        }
    : {};

  return (
    <View
      className={cn("overflow-hidden", className)}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        setViewportLength(vertical ? height : width);
        onLayout?.(event);
      }}
      {...interaction}
      {...props}
    >
      {children}
    </View>
  );
}

function MarqueeContent({
  className,
  children,
  style,
  ...props
}: ViewProps & { className?: string }) {
  const { vertical, side, spacing, autoFill, offset, copyLength, viewportLength } =
    useMarqueeContext();
  const [measured, setMeasured] = React.useState(0);

  const copies =
    autoFill && measured > 0 && viewportLength > 0
      ? Math.max(2, Math.ceil(viewportLength / measured) + 1)
      : 2;

  const onCopyLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    const length = vertical ? height : width;
    if (Math.abs(length - measured) < 0.5) return;
    copyLength.set(length);
    setMeasured(length);
  };

  const animatedStyle = useAnimatedStyle(() => {
    const length = copyLength.value;
    const towardStart = side === "start" || side === "top";
    const shift = towardStart ? -offset.value : offset.value - length;
    return {
      transform: vertical ? [{ translateY: shift }] : [{ translateX: shift }],
    };
  });

  const copyStyle = vertical
    ? { gap: spacing, paddingBottom: spacing }
    : { gap: spacing, paddingRight: spacing };

  return (
    <Animated.View
      className={cn(vertical ? "flex-col" : "flex-row self-start", className)}
      style={[animatedStyle, style]}
      {...props}
    >
      {Array.from({ length: copies }, (_, index) => {
        const hidden = index > 0;
        return (
          <View
            key={index}
            onLayout={index === 0 ? onCopyLayout : undefined}
            className={cn(vertical ? "flex-col" : "flex-row", "shrink-0")}
            style={copyStyle}
            aria-hidden={hidden}
            accessibilityElementsHidden={hidden}
            importantForAccessibility={hidden ? "no-hide-descendants" : "auto"}
          >
            {children}
          </View>
        );
      })}
    </Animated.View>
  );
}

function MarqueeItem({
  className,
  ...props
}: ViewProps & { className?: string }) {
  return <View className={cn("shrink-0", className)} {...props} />;
}

function transparentOf(color: string) {
  const hex = color.replace("#", "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return "transparent";
  const full =
    hex.length === 3
      ? hex
          .split("")
          .map((c) => c + c)
          .join("")
      : hex;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0)`;
}

function MarqueeEdge({
  side,
  color = "#FFFFFF",
  size = "20%",
}: {
  side: Side;
  color?: string;
  size?: number | `${number}%`;
}) {
  const vertical = side === "top" || side === "bottom";
  const fromEdge = side === "start" || side === "top";
  const clear = transparentOf(color);

  return (
    <LinearGradient
      pointerEvents="none"
      colors={[color, clear]}
      start={vertical ? { x: 0, y: fromEdge ? 0 : 1 } : { x: fromEdge ? 0 : 1, y: 0 }}
      end={vertical ? { x: 0, y: fromEdge ? 1 : 0 } : { x: fromEdge ? 1 : 0, y: 0 }}
      style={[
        styles.edge,
        vertical
          ? { left: 0, right: 0, height: size }
          : { top: 0, bottom: 0, width: size },
        vertical
          ? fromEdge
            ? { top: 0 }
            : { bottom: 0 }
          : fromEdge
            ? { left: 0 }
            : { right: 0 },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  edge: { position: "absolute", zIndex: 1 },
});

export { Marquee, MarqueeContent, MarqueeEdge, MarqueeItem, MarqueeView };
