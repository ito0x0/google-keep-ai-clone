import { Text, View, Pressable, Animated } from "react-native";
import { useRef, useState } from "react";
import { useColors } from "@/hooks/use-colors";
import { Note, COLOR_CODES } from "@/lib/types/note";
import { cn } from "@/lib/utils";
import ReAnimated, {
  FadeIn,
  FadeOut,
  ZoomIn,
  Layout,
} from "react-native-reanimated";

interface NoteCardProps {
  note: Note;
  onPress?: () => void;
  onLongPress?: () => void;
  onDelete?: () => void;
  variant?: "grid" | "list";
}

export function NoteCard({
  note,
  onPress,
  onLongPress,
  onDelete,
  variant = "grid",
}: NoteCardProps) {
  const colors = useColors();
  const [isPressed, setIsPressed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    setIsPressed(true);
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    setIsPressed(false);
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const cardBackgroundColor = COLOR_CODES[note.color] || COLOR_CODES.white;

  if (variant === "list") {
    return (
      <ReAnimated.View
        entering={FadeIn.duration(300)}
        layout={Layout.springify()}
        className="mb-2"
      >
        <Pressable
          onPress={onPress}
          onLongPress={onLongPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.8 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            },
          ]}
          className="rounded-xl overflow-hidden"
        >
          <View
            style={{
              backgroundColor: cardBackgroundColor,
              shadowColor: colors.foreground,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 2,
            }}
            className="p-4 rounded-xl flex-row items-center justify-between"
          >
            <View className="flex-1 mr-3">
              <Text className="text-base font-semibold text-foreground mb-1 line-clamp-1">
                {note.title || "無題のメモ"}
              </Text>
              <Text className="text-sm text-muted line-clamp-1">
                {note.content}
              </Text>
              {note.labels.length > 0 && (
                <View className="flex-row gap-1 mt-2">
                  {note.labels.slice(0, 2).map((tag) => (
                    <View
                      key={tag}
                      className="bg-white/40 px-2 py-1 rounded-full"
                    >
                      <Text className="text-xs font-medium text-foreground">
                        {tag}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
            {note.isPinned && (
              <Text className="text-lg">📌</Text>
            )}
          </View>
        </Pressable>
      </ReAnimated.View>
    );
  }

  // Grid variant
  return (
    <ReAnimated.View
      entering={ZoomIn.duration(300)}
      layout={Layout.springify()}
      className="flex-1 min-w-[45%] mb-4"
    >
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.85 : 1,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          },
        ]}
        className="rounded-xl overflow-hidden"
      >
        <View
          style={{
            backgroundColor: cardBackgroundColor,
            shadowColor: colors.foreground,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 8,
            elevation: 3,
          }}
          className="p-4 rounded-xl min-h-[140px] justify-between"
        >
          <View>
            <View className="flex-row items-start justify-between mb-2">
              <Text className="text-base font-semibold text-foreground flex-1 line-clamp-2">
                {note.title || "無題のメモ"}
              </Text>
              {note.isPinned && (
                <Text className="text-lg ml-2">📌</Text>
              )}
            </View>
            <Text className="text-sm text-muted line-clamp-3">
              {note.content}
            </Text>
          </View>

          <View className="mt-3">
            {note.labels.length > 0 && (
              <View className="flex-row flex-wrap gap-1 mb-2">
                {note.labels.slice(0, 2).map((tag) => (
                  <View key={tag} className="bg-white/50 px-2 py-1 rounded-full">
                    <Text className="text-xs text-foreground font-medium">
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            )}
            <Text className="text-xs text-muted">
              {new Date(note.updatedAt).toLocaleDateString("ja-JP")}
            </Text>
          </View>
        </View>
      </Pressable>
    </ReAnimated.View>
  );
}
