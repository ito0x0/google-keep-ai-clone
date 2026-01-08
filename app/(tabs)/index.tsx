import { ScrollView, Text, View, TouchableOpacity, FlatList, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  tags: string[];
  updatedAt: Date;
}

const MOCK_NOTES: Note[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ...",
    color: "#FEF3C7",
    tags: ["プロジェクト", "計画"],
    updatedAt: new Date(),
  },
  {
    id: "2",
    title: "買い物リスト",
    content: "- 牛乳\n- パン\n- 卵",
    color: "#FCE7F3",
    tags: ["買い物"],
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: "3",
    title: "会議メモ",
    content: "Q1目標について議論...",
    color: "#DBEAFE",
    tags: ["会議", "重要"],
    updatedAt: new Date(Date.now() - 172800000),
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const renderNoteCard = ({ item }: { item: Note }) => (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="flex-1 min-w-[45%] mb-4 rounded-lg overflow-hidden"
    >
      <View
        style={{ backgroundColor: item.color }}
        className="p-4 rounded-lg min-h-[140px] justify-between"
      >
        <View>
          <Text className="text-base font-semibold text-foreground mb-2 line-clamp-2">
            {item.title || "無題のメモ"}
          </Text>
          <Text className="text-sm text-muted line-clamp-3">{item.content}</Text>
        </View>
        <View className="flex-row flex-wrap gap-1 mt-3">
          {item.tags.slice(0, 2).map((tag) => (
            <View key={tag} className="bg-white/50 px-2 py-1 rounded">
              <Text className="text-xs text-foreground font-medium">{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );

  const renderListItem = ({ item }: { item: Note }) => (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="mb-2 rounded-lg overflow-hidden"
    >
      <View
        style={{ backgroundColor: item.color }}
        className="p-4 rounded-lg flex-row items-center justify-between"
      >
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground mb-1">
            {item.title || "無題のメモ"}
          </Text>
          <Text className="text-sm text-muted line-clamp-1">{item.content}</Text>
        </View>
        <IconSymbol name="chevron.right" size={20} color={colors.muted} />
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-4">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-2xl font-bold text-foreground">メモ</Text>
        <View className="flex-row gap-2">
          <Pressable
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            className="p-2 rounded-lg bg-surface"
          >
            <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color={colors.primary} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            className="p-2 rounded-lg bg-primary"
          >
            <IconSymbol name="paperplane.fill" size={20} color="white" />
          </Pressable>
        </View>
      </View>

      {/* View Mode Toggle */}
      <View className="flex-row gap-2 mb-4">
        <Pressable
          onPress={() => setViewMode("grid")}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          className={cn(
            "flex-1 py-2 rounded-lg items-center",
            viewMode === "grid" ? "bg-primary" : "bg-surface"
          )}
        >
          <Text className={cn("font-medium", viewMode === "grid" ? "text-white" : "text-foreground")}>
            グリッド
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setViewMode("list")}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          className={cn(
            "flex-1 py-2 rounded-lg items-center",
            viewMode === "list" ? "bg-primary" : "bg-surface"
          )}
        >
          <Text className={cn("font-medium", viewMode === "list" ? "text-white" : "text-foreground")}>
            リスト
          </Text>
        </Pressable>
      </View>

      {/* Notes List/Grid */}
      {viewMode === "grid" ? (
        <FlatList
          data={notes}
          renderItem={renderNoteCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <FlatList
          data={notes}
          renderItem={renderListItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </ScreenContainer>
  );
}
