import { Pressable, View, Text } from "react-native";
import { useState } from "react";
import { useColors } from "@/hooks/use-colors";
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  ZoomIn,
  ZoomOut,
} from "react-native-reanimated";
import { IconSymbol } from "./ui/icon-symbol";

interface FABOption {
  id: string;
  label: string;
  icon: string;
  onPress: () => void;
}

interface FloatingActionButtonProps {
  options?: FABOption[];
  onPress?: () => void;
}

export function FloatingActionButton({
  options = [],
  onPress,
}: FloatingActionButtonProps) {
  const colors = useColors();
  const [isExpanded, setIsExpanded] = useState(false);
  const scale = useSharedValue(1);

  const handlePress = () => {
    if (options.length === 0) {
      onPress?.();
    } else {
      setIsExpanded(!isExpanded);
      scale.value = withSpring(isExpanded ? 1 : 1.1);
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="absolute bottom-20 right-4">
      {/* FAB Options */}
      {isExpanded &&
        options.map((option, index) => (
          <Animated.View
            key={option.id}
            entering={ZoomIn.delay(index * 50)}
            exiting={ZoomOut}
            style={{
              position: "absolute",
              bottom: (index + 1) * 70,
              right: 0,
            }}
          >
            <Pressable
              onPress={() => {
                option.onPress();
                setIsExpanded(false);
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.9 : 1 }],
                },
              ]}
              className="items-center gap-2"
            >
              <View className="bg-white rounded-full p-3 shadow-lg" style={{
                shadowColor: colors.foreground,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 4,
                elevation: 4,
              }}>
                <Text className="text-lg">{option.icon}</Text>
              </View>
              <View className="bg-surface rounded-lg px-2 py-1">
                <Text className="text-xs font-medium text-foreground">
                  {option.label}
                </Text>
              </View>
            </Pressable>
          </Animated.View>
        ))}

      {/* Main FAB */}
      <Animated.View style={animatedStyle}>
        <Pressable
          onPress={handlePress}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.85 : 1,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
          className="w-16 h-16 rounded-full bg-primary items-center justify-center shadow-lg"
          accessibilityLabel="新しいメモを作成"
          accessibilityRole="button"
        >
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            style={{
              position: "absolute",
            }}
          >
            <Text className="text-2xl">
              {isExpanded ? "✕" : "✎"}
            </Text>
          </Animated.View>
        </Pressable>
      </Animated.View>
    </View>
  );
}
