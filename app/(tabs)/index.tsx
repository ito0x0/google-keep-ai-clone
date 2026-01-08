import {
  ScrollView,
  Text,
  View,
  Pressable,
  FlatList,
  TextInput,
} from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Note, COLOR_CODES } from "@/lib/types/note";
import { SPACING, GOLDEN_RADIUS } from "@/lib/design/golden-ratio";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

// Mock data
const MOCK_NOTES: Note[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ...",
    color: "yellow",
    labels: ["プロジェクト", "計画"],
    images: [],
    attachments: [],
    isPinned: true,
    isArchived: false,
    createdAt: new Date("2026-01-08"),
    updatedAt: new Date("2026-01-08"),
    checklist: [],
  },
  {
    id: "2",
    title: "買い物リスト",
    content: "- 牛乳\n- パン\n- 卵",
    color: "pink",
    labels: ["買い物"],
    images: [],
    attachments: [],
    isPinned: false,
    isArchived: false,
    createdAt: new Date("2026-01-07"),
    updatedAt: new Date("2026-01-07"),
    checklist: [],
  },
  {
    id: "3",
    title: "会議メモ",
    content: "Q1目標について議論...",
    color: "blue",
    labels: ["会議", "重要"],
    images: [],
    attachments: [],
    isPinned: false,
    isArchived: false,
    createdAt: new Date("2026-01-06"),
    updatedAt: new Date("2026-01-06"),
    checklist: [],
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const [displayMode, setDisplayMode] = useState<"grid" | "list">("grid");
  const [selectedTag, setSelectedTag] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const tags = ["all", "プロジェクト", "会議", "計画", "買い物", "重要"];

  const filteredNotes = MOCK_NOTES.filter((note) => {
    const matchesTag =
      selectedTag === "all" || note.labels.includes(selectedTag);
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const regularNotes = filteredNotes.filter((n) => !n.isPinned);

  const renderNoteCard = (note: Note, index: number) => {
    const bgColor = COLOR_CODES[note.color] || COLOR_CODES.white;

    return (
      <Animated.View
        key={note.id}
        entering={ZoomIn.delay(index * 50)}
        className={displayMode === "grid" ? "flex-1 min-w-[48%]" : "w-full"}
      >
        <Pressable
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.85 : 1,
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
          className="rounded-2xl overflow-hidden"
        >
          <View
            style={{
              backgroundColor: bgColor,
              shadowColor: colors.foreground,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}
            className={`rounded-2xl p-4 ${
              displayMode === "grid" ? "min-h-[160px]" : "min-h-[100px]"
            }`}
          >
            <View className="flex-row items-start justify-between mb-2">
              <View className="flex-1">
                <Text className="text-lg font-bold text-foreground">
                  {note.title}
                </Text>
              </View>
              {note.isPinned && <Text className="text-lg ml-2">📌</Text>}
            </View>

            <Text
              className="text-sm text-foreground/70 mb-3 leading-relaxed"
              numberOfLines={displayMode === "grid" ? 2 : 1}
            >
              {note.content}
            </Text>

            <View className="flex-row flex-wrap gap-1">
              {note.labels.map((label) => (
                <View
                  key={label}
                  className="bg-black/10 rounded-full px-2 py-1"
                >
                  <Text className="text-xs font-medium text-foreground">
                    {label}
                  </Text>
                </View>
              ))}
            </View>

            <Text className="text-xs text-foreground/50 mt-3">
              {new Date(note.updatedAt).toLocaleDateString("ja-JP")}
            </Text>
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <ScreenContainer className="p-0">
      <Animated.View entering={FadeIn.duration(300)} className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <Text className="text-3xl font-bold text-foreground">メモ</Text>
        </View>

        {/* Search Bar */}
        <View className="px-4 py-3 border-b border-border">
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
            className="flex-row items-center rounded-full px-4 py-2.5 border"
          >
            <Text className="text-lg mr-2">🔍</Text>
            <TextInput
              placeholder="メモを検索..."
              placeholderTextColor={colors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 text-foreground"
            />
          </View>
        </View>

        {/* Controls */}
        <View className="px-4 py-3 flex-row items-center justify-between border-b border-border">
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => setDisplayMode("grid")}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              className={`px-3 py-1.5 rounded-lg ${
                displayMode === "grid"
                  ? "bg-primary"
                  : "bg-surface"
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  displayMode === "grid"
                    ? "text-white"
                    : "text-foreground"
                }`}
              >
                ⊞ グリッド
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setDisplayMode("list")}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              className={`px-3 py-1.5 rounded-lg ${
                displayMode === "list"
                  ? "bg-primary"
                  : "bg-surface"
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  displayMode === "list"
                    ? "text-white"
                    : "text-foreground"
                }`}
              >
                ≡ リスト
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Tags */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 py-2 border-b border-border"
          contentContainerStyle={{ gap: 8, paddingVertical: 8 }}
        >
          {tags.map((tag) => (
            <Pressable
              key={tag}
              onPress={() => setSelectedTag(tag)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className={`px-3 py-1.5 rounded-full ${
                selectedTag === tag
                  ? "bg-primary"
                  : "bg-surface border border-border"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  selectedTag === tag
                    ? "text-white"
                    : "text-foreground"
                }`}
              >
                {tag === "all" ? "すべて" : tag}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Content */}
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
          {/* Pinned Notes */}
          {pinnedNotes.length > 0 && (
            <View className="px-4 py-3">
              <Text className="text-sm font-semibold text-muted mb-2">
                📌 ピン留め
              </Text>
              <View
                className={
                  displayMode === "grid"
                    ? "flex-row flex-wrap gap-3"
                    : "gap-2"
                }
              >
                {pinnedNotes.map((note, idx) => renderNoteCard(note, idx))}
              </View>
            </View>
          )}

          {/* Regular Notes */}
          {regularNotes.length > 0 && (
            <View className="px-4 py-3">
              {pinnedNotes.length > 0 && (
                <Text className="text-sm font-semibold text-muted mb-2">
                  その他
                </Text>
              )}
              <View
                className={
                  displayMode === "grid"
                    ? "flex-row flex-wrap gap-3"
                    : "gap-2"
                }
              >
                {regularNotes.map((note, idx) =>
                  renderNoteCard(note, idx + pinnedNotes.length)
                )}
              </View>
            </View>
          )}

          {/* Empty State */}
          {filteredNotes.length === 0 && (
            <View className="flex-1 items-center justify-center py-12">
              <Text className="text-4xl mb-3">📝</Text>
              <Text className="text-lg font-semibold text-foreground mb-1">
                メモがありません
              </Text>
              <Text className="text-sm text-muted">
                新しいメモを作成してみましょう
              </Text>
            </View>
          )}
        </ScrollView>
      </Animated.View>
    </ScreenContainer>
  );
}
