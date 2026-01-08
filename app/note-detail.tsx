import { View, Text, TextInput, ScrollView, Pressable, FlatList } from "react-native";
import { useState, useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Note, COLOR_CODES } from "@/lib/types/note";
import Animated, { FadeIn } from "react-native-reanimated";

export default function NoteDetailScreen() {
  const colors = useColors();
  const router = useRouter();
  const params = useLocalSearchParams();
  const noteId = params.id as string;

  // Mock note data - would be fetched from storage in real app
  const [note, setNote] = useState<Note>({
    id: noteId || "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ\n\n## Phase 1\n- UI設計\n- データモデル\n\n## Phase 2\n- Google Drive連携",
    color: "yellow",
    labels: ["プロジェクト", "計画"],
    images: [],
    attachments: [],
    isPinned: true,
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    checklist: [],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showLabelEditor, setShowLabelEditor] = useState(false);
  const [newLabel, setNewLabel] = useState("");

  const handleSave = () => {
    setNote({
      ...note,
      title: editTitle,
      content: editContent,
      updatedAt: new Date(),
    });
    setIsEditing(false);
  };

  const handleAddLabel = () => {
    if (newLabel.trim() && !note.labels.includes(newLabel)) {
      setNote({
        ...note,
        labels: [...note.labels, newLabel],
      });
      setNewLabel("");
    }
  };

  const handleRemoveLabel = (label: string) => {
    setNote({
      ...note,
      labels: note.labels.filter((l) => l !== label),
    });
  };

  const handleColorChange = (newColor: typeof note.color) => {
    setNote({ ...note, color: newColor });
    setShowColorPicker(false);
  };

  const handleTogglePin = () => {
    setNote({ ...note, isPinned: !note.isPinned });
  };

  const cardBackgroundColor = COLOR_CODES[note.color] || COLOR_CODES.white;

  return (
    <ScreenContainer className="p-0 bg-background">
      <Animated.View entering={FadeIn.duration(300)} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            className="p-2"
          >
            <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={colors.primary} />
          </Pressable>
          <View className="flex-row gap-2">
            {isEditing ? (
              <Pressable
                onPress={handleSave}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className="px-4 py-2 bg-primary rounded-lg"
              >
                <Text className="text-white font-semibold">保存</Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={() => setIsEditing(true)}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
                className="p-2"
              >
                <IconSymbol name="paperplane.fill" size={20} color={colors.primary} />
              </Pressable>
            )}
            <Pressable
              onPress={handleTogglePin}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              className="p-2"
            >
              <Text className="text-lg">{note.isPinned ? "📌" : "📍"}</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
          {/* Note Card Preview */}
          <View
            style={{
              backgroundColor: cardBackgroundColor,
              shadowColor: colors.foreground,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}
            className="m-4 p-4 rounded-xl"
          >
            {isEditing ? (
              <>
                <TextInput
                  value={editTitle}
                  onChangeText={setEditTitle}
                  placeholder="タイトルを入力..."
                  placeholderTextColor={colors.muted}
                  className="text-xl font-bold text-foreground mb-3"
                  multiline
                />
                <TextInput
                  value={editContent}
                  onChangeText={setEditContent}
                  placeholder="メモの内容を入力..."
                  placeholderTextColor={colors.muted}
                  className="text-base text-foreground"
                  multiline
                  style={{ minHeight: 200 }}
                />
              </>
            ) : (
              <>
                <Text className="text-xl font-bold text-foreground mb-3">
                  {note.title}
                </Text>
                <Text className="text-base text-foreground leading-relaxed whitespace-pre-wrap">
                  {note.content}
                </Text>
              </>
            )}
          </View>

          {/* Labels Section */}
          <View className="px-4 py-3">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-semibold text-foreground">ラベル</Text>
              <Pressable
                onPress={() => setShowLabelEditor(!showLabelEditor)}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              >
                <Text className="text-primary font-semibold">編集</Text>
              </Pressable>
            </View>

            <View className="flex-row flex-wrap gap-2">
              {note.labels.map((label) => (
                <View
                  key={label}
                  className="bg-surface px-3 py-1.5 rounded-full flex-row items-center gap-2"
                >
                  <Text className="text-sm font-medium text-foreground">
                    {label}
                  </Text>
                  {showLabelEditor && (
                    <Pressable
                      onPress={() => handleRemoveLabel(label)}
                      style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
                    >
                      <Text className="text-lg">✕</Text>
                    </Pressable>
                  )}
                </View>
              ))}
            </View>

            {showLabelEditor && (
              <View className="mt-3 flex-row gap-2">
                <TextInput
                  value={newLabel}
                  onChangeText={setNewLabel}
                  placeholder="新しいラベルを入力..."
                  placeholderTextColor={colors.muted}
                  className="flex-1 bg-surface px-3 py-2 rounded-lg text-foreground"
                />
                <Pressable
                  onPress={handleAddLabel}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  className="bg-primary px-4 py-2 rounded-lg items-center justify-center"
                >
                  <Text className="text-white font-semibold">追加</Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* Color Picker */}
          <View className="px-4 py-3">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-semibold text-foreground">背景色</Text>
              <Pressable
                onPress={() => setShowColorPicker(!showColorPicker)}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              >
                <Text className="text-primary font-semibold">
                  {showColorPicker ? "完了" : "変更"}
                </Text>
              </Pressable>
            </View>

            {showColorPicker && (
              <View className="flex-row flex-wrap gap-2">
                {(Object.keys(COLOR_CODES) as Array<keyof typeof COLOR_CODES>).map(
                  (color) => (
                    <Pressable
                      key={color}
                      onPress={() => handleColorChange(color)}
                      style={({ pressed }) => [
                        {
                          opacity: pressed ? 0.7 : 1,
                          backgroundColor: COLOR_CODES[color],
                        },
                      ]}
                      className={`w-12 h-12 rounded-full ${
                        note.color === color ? "border-2 border-primary" : ""
                      }`}
                    />
                  )
                )}
              </View>
            )}
          </View>

          {/* Metadata */}
          <View className="px-4 py-3 border-t border-border">
            <Text className="text-xs text-muted mb-1">
              作成日: {new Date(note.createdAt).toLocaleDateString("ja-JP")}
            </Text>
            <Text className="text-xs text-muted">
              更新日: {new Date(note.updatedAt).toLocaleDateString("ja-JP")}
            </Text>
          </View>

          {/* Delete Button */}
          <View className="px-4 py-3">
            <Pressable
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="bg-error/10 px-4 py-3 rounded-lg items-center"
            >
              <Text className="text-error font-semibold">メモを削除</Text>
            </Pressable>
          </View>
        </ScrollView>
      </Animated.View>
    </ScreenContainer>
  );
}
