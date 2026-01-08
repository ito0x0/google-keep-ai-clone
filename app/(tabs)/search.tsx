import {
  ScrollView,
  Text,
  View,
  TextInput,
  Pressable,
} from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

interface SearchResult {
  id: string;
  title: string;
  preview: string;
  type: "note" | "tag";
  icon: string;
}

const MOCK_RESULTS: SearchResult[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    preview: "AI Keep Drive の実装ロードマップ...",
    type: "note",
    icon: "📝",
  },
  {
    id: "2",
    title: "会議メモ",
    preview: "Q1目標について議論...",
    type: "note",
    icon: "📝",
  },
  {
    id: "3",
    title: "プロジェクト",
    preview: "タグ - 3個のメモ",
    type: "tag",
    icon: "🏷️",
  },
];

export default function SearchScreen() {
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text.trim().length > 0) {
      setIsSearching(true);
      setTimeout(() => {
        setSearchResults(
          MOCK_RESULTS.filter(
            (r) =>
              r.title.toLowerCase().includes(text.toLowerCase()) ||
              r.preview.toLowerCase().includes(text.toLowerCase())
          )
        );
        setIsSearching(false);
      }, 300);
    } else {
      setSearchResults([]);
    }
  };

  const renderSearchResult = (item: SearchResult, index: number) => (
    <Animated.View
      key={item.id}
      entering={ZoomIn.delay(index * 50)}
      className="w-full"
    >
      <Pressable
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        className="bg-surface rounded-xl p-3 mb-2"
      >
        <View className="flex-row items-start gap-3">
          <Text className="text-2xl">{item.icon}</Text>
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">
              {item.title}
            </Text>
            <Text className="text-sm text-muted mt-1 leading-relaxed">
              {item.preview}
            </Text>
            <View className="mt-2">
              <Text className="text-xs font-medium text-primary">
                {item.type === "note" ? "メモ" : "タグ"}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <ScreenContainer className="p-0">
      <Animated.View entering={FadeIn.duration(300)} className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <Text className="text-3xl font-bold text-foreground">検索</Text>
        </View>

        {/* Search Input */}
        <View className="px-4 py-3 border-b border-border">
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
            className="flex-row items-center rounded-full px-4 py-3 border"
          >
            <Text className="text-lg mr-3">🔍</Text>
            <TextInput
              placeholder="メモ、タグ、キーワードを検索..."
              placeholderTextColor={colors.muted}
              value={searchQuery}
              onChangeText={handleSearch}
              className="flex-1 text-foreground text-base"
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                }}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              >
                <Text className="text-lg">✕</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Results */}
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
          {isSearching && (
            <View className="px-4 py-6 items-center">
              <Text className="text-sm text-muted">検索中...</Text>
            </View>
          )}

          {!isSearching && searchQuery.length > 0 && searchResults.length > 0 && (
            <View className="px-4 py-3">
              <Text className="text-sm font-semibold text-muted mb-3">
                検索結果 ({searchResults.length})
              </Text>
              {searchResults.map((result, idx) =>
                renderSearchResult(result, idx)
              )}
            </View>
          )}

          {!isSearching && searchQuery.length > 0 && searchResults.length === 0 && (
            <View className="flex-1 items-center justify-center py-12">
              <Text className="text-4xl mb-3">🔍</Text>
              <Text className="text-base font-semibold text-foreground mb-1">
                結果が見つかりません
              </Text>
              <Text className="text-sm text-muted">
                別のキーワードで試してください
              </Text>
            </View>
          )}

          {searchQuery.length === 0 && (
            <View className="px-4 py-6">
              <Text className="text-sm font-semibold text-muted mb-3">
                💡 検索のコツ
              </Text>
              <View className="gap-2">
                <TipItem
                  icon="🔤"
                  title="テキスト検索"
                  description="メモのタイトルや内容から検索"
                />
                <TipItem
                  icon="🏷️"
                  title="タグで検索"
                  description="タグ名を入力して関連メモを表示"
                />
                <TipItem
                  icon="📅"
                  title="日付で検索"
                  description="「2026-01-08」など日付を入力"
                />
                <TipItem
                  icon="🎨"
                  title="色で検索"
                  description="「黄色」「ピンク」など色で絞り込み"
                />
              </View>

              <Text className="text-sm font-semibold text-muted mt-6 mb-3">
                📌 最近検索した内容
              </Text>
              <View className="gap-2">
                <RecentSearchItem text="プロジェクト" />
                <RecentSearchItem text="会議" />
                <RecentSearchItem text="買い物" />
              </View>
            </View>
          )}
        </ScrollView>
      </Animated.View>
    </ScreenContainer>
  );
}

interface TipItemProps {
  icon: string;
  title: string;
  description: string;
}

function TipItem({ icon, title, description }: TipItemProps) {
  return (
    <View className="bg-surface rounded-lg p-3 flex-row gap-3">
      <Text className="text-xl">{icon}</Text>
      <View className="flex-1">
        <Text className="text-sm font-semibold text-foreground">
          {title}
        </Text>
        <Text className="text-xs text-muted mt-1">
          {description}
        </Text>
      </View>
    </View>
  );
}

interface RecentSearchItemProps {
  text: string;
}

function RecentSearchItem({ text }: RecentSearchItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="bg-surface rounded-lg px-3 py-2 flex-row items-center justify-between"
    >
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-foreground">{text}</Text>
      </View>
      <Text className="text-lg">→</Text>
    </Pressable>
  );
}
