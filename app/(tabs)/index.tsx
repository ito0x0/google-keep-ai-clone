import { ScrollView, Text, View, TouchableOpacity, FlatList, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";
import { NoteCard } from "@/components/note-card";
import { Note } from "@/lib/types/note";
import Animated, { FadeIn, Layout } from "react-native-reanimated";

interface MockNote {
  id: string;
  title: string;
  content: string;
  color: "yellow" | "pink" | "blue" | "green" | "purple" | "gray" | "white";
  tags: string[];
  updatedAt: Date;
  isPinned: boolean;
}

const MOCK_NOTES: MockNote[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ...",
    color: "yellow",
    tags: ["プロジェクト", "計画"],
    updatedAt: new Date(),
    isPinned: true,
  },
  {
    id: "2",
    title: "買い物リスト",
    content: "- 牛乳\n- パン\n- 卵",
    color: "pink",
    tags: ["買い物"],
    updatedAt: new Date(Date.now() - 86400000),
    isPinned: false,
  },
  {
    id: "3",
    title: "会議メモ",
    content: "Q1目標について議論...",
    color: "blue",
    tags: ["会議", "重要"],
    updatedAt: new Date(Date.now() - 172800000),
    isPinned: false,
  },
];

const convertToNote = (mockNote: MockNote): Note => ({
  ...mockNote,
  labels: mockNote.tags,
  images: [],
  attachments: [],
  isArchived: false,
  createdAt: new Date(),
  checklist: [],
});

export default function HomeScreen() {
  const colors = useColors();
  const [notes, setNotes] = useState<MockNote[]>(MOCK_NOTES);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // フィルタリング
  const filteredNotes: MockNote[] = selectedTag
    ? notes.filter((note) => note.tags.includes(selectedTag))
    : notes;

  // ピン留めされたメモと通常のメモを分離
  const pinnedNotes = filteredNotes.filter((note) => note.isPinned);
  const regularNotes = filteredNotes.filter((note) => !note.isPinned);

  // すべてのタグを取得
  const allTags = Array.from(
    new Set(notes.flatMap((note) => note.tags))
  ).sort();

  const EmptyState = () => (
    <Animated.View
      entering={FadeIn.duration(400)}
      className="items-center justify-center py-16"
    >
      <Text className="text-6xl mb-4">📝</Text>
      <Text className="text-lg font-semibold text-foreground mb-2">
        メモがありません
      </Text>
      <Text className="text-sm text-muted text-center px-4">
        新しいメモを作成して、アイデアを整理しましょう
      </Text>
    </Animated.View>
  );

  return (
    <ScreenContainer className="p-0">
      <Animated.ScrollView
        entering={FadeIn.duration(300)}
        contentContainerStyle={{ paddingBottom: 20 }}
        className="flex-1"
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-3xl font-bold text-foreground">メモ</Text>
            <View className="flex-row gap-2">
              <Pressable
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
                className="p-2.5 rounded-full bg-surface"
              >
                <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color={colors.primary} />
              </Pressable>
              <Pressable
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
                className="p-2.5 rounded-full bg-primary"
              >
                <IconSymbol name="paperplane.fill" size={20} color="white" />
              </Pressable>
            </View>
          </View>

          {/* Search Bar */}
          <View className="bg-surface rounded-full px-4 py-3 flex-row items-center gap-3 mb-4">
            <IconSymbol name="chevron.left.forwardslash.chevron.right" size={18} color={colors.muted} />
            <Text className="text-foreground opacity-50 flex-1">メモを検索...</Text>
          </View>

          {/* View Mode Toggle */}
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => setViewMode("grid")}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className={cn(
                "flex-1 py-2.5 rounded-lg items-center",
                viewMode === "grid" ? "bg-primary" : "bg-surface"
              )}
            >
              <Text className={cn("font-semibold text-sm", viewMode === "grid" ? "text-white" : "text-foreground")}>
                グリッド
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setViewMode("list")}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className={cn(
                "flex-1 py-2.5 rounded-lg items-center",
                viewMode === "list" ? "bg-primary" : "bg-surface"
              )}
            >
              <Text className={cn("font-semibold text-sm", viewMode === "list" ? "text-white" : "text-foreground")}>
                リスト
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Tags Filter */}
        {allTags.length > 0 && (
          <View className="px-4 py-3">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
              className="flex-row"
            >
              <Pressable
                onPress={() => setSelectedTag(null)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className={cn(
                  "px-3 py-1.5 rounded-full",
                  selectedTag === null ? "bg-primary" : "bg-surface border border-border"
                )}
              >
                <Text className={cn("text-sm font-medium", selectedTag === null ? "text-white" : "text-foreground")}>
                  すべて
                </Text>
              </Pressable>
              {allTags.map((tag) => (
                <Pressable
                  key={tag}
                  onPress={() => setSelectedTag(tag)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  className={cn(
                    "px-3 py-1.5 rounded-full",
                    selectedTag === tag ? "bg-primary" : "bg-surface border border-border"
                  )}
                >
                  <Text className={cn("text-sm font-medium", selectedTag === tag ? "text-white" : "text-foreground")}>
                    {tag}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Pinned Notes */}
        {pinnedNotes.length > 0 && (
          <View className="px-4 py-2">
            <Text className="text-xs font-semibold text-muted uppercase mb-2">
              ピン留め
            </Text>
            {viewMode === "grid" ? (
              <View className="flex-row flex-wrap justify-between">
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={convertToNote(note)}
                    variant="grid"
                  />
                ))}
              </View>
            ) : (
              <FlatList
                data={pinnedNotes}
                renderItem={({ item }) => (
                  <NoteCard
                    note={convertToNote(item)}
                    variant="list"
                  />
                )}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            )}
          </View>
        )}

        {/* Regular Notes */}
        {regularNotes.length > 0 && (
          <View className="px-4 py-2">
            {pinnedNotes.length > 0 && (
              <Text className="text-xs font-semibold text-muted uppercase mb-2">
                その他
              </Text>
            )}
            {viewMode === "grid" ? (
              <View className="flex-row flex-wrap justify-between">
                {regularNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={convertToNote(note)}
                    variant="grid"
                  />
                ))}
              </View>
            ) : (
              <FlatList
                data={regularNotes}
                renderItem={({ item }) => (
                  <NoteCard
                    note={convertToNote(item)}
                    variant="list"
                  />
                )}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            )}
          </View>
        )}

        {/* Empty State */}
        {filteredNotes.length === 0 && <EmptyState />}
      </Animated.ScrollView>
    </ScreenContainer>
  );
}
