import { Text, View, TextInput, FlatList, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface SearchResult {
  id: string;
  title: string;
  content: string;
  type: "note" | "web";
  source?: string;
}

const MOCK_RESULTS: SearchResult[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ...",
    type: "note",
  },
  {
    id: "2",
    title: "AI メモアプリの最新トレンド",
    content: "2024年のメモアプリは AI 機能を中心に...",
    type: "web",
    source: "tech-blog.com",
  },
];

export default function SearchScreen() {
  const colors = useColors();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setResults(MOCK_RESULTS);
      setIsSearching(false);
    }, 500);
  };

  const renderResult = ({ item }: { item: SearchResult }) => (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="mb-3 rounded-lg overflow-hidden"
    >
      <View className="bg-surface p-4 rounded-lg">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-base font-semibold text-foreground flex-1">
            {item.title}
          </Text>
          <View className="bg-primary/20 px-2 py-1 rounded">
            <Text className="text-xs font-medium text-primary">
              {item.type === "note" ? "メモ" : "Web"}
            </Text>
          </View>
        </View>
        <Text className="text-sm text-muted line-clamp-2">{item.content}</Text>
        {item.source && (
          <Text className="text-xs text-muted mt-2">{item.source}</Text>
        )}
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-4">
      {/* Header */}
      <Text className="text-2xl font-bold text-foreground mb-6">検索</Text>

      {/* Search Bar */}
      <View className="flex-row items-center gap-2 mb-6 bg-surface rounded-lg px-4 py-3">
        <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color={colors.muted} />
        <TextInput
          placeholder="メモを検索..."
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          className="flex-1 text-foreground"
        />
        {query && (
          <Pressable onPress={() => setQuery("")}>
            <Text className="text-foreground font-semibold">✕</Text>
          </Pressable>
        )}
      </View>

      {/* Search Options */}
      <View className="flex-row gap-2 mb-6">
        <Pressable className="flex-1 bg-primary/10 py-2 rounded-lg items-center">
          <Text className="text-sm font-medium text-primary">AI検索</Text>
        </Pressable>
        <Pressable className="flex-1 bg-surface py-2 rounded-lg items-center">
          <Text className="text-sm font-medium text-foreground">Web検索</Text>
        </Pressable>
        <Pressable className="flex-1 bg-surface py-2 rounded-lg items-center">
          <Text className="text-sm font-medium text-foreground">水平思考</Text>
        </Pressable>
      </View>

      {/* Results */}
      {results.length > 0 ? (
        <FlatList
          data={results}
          renderItem={renderResult}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : query ? (
        <View className="items-center justify-center py-12">
          <Text className="text-muted text-center">
            検索結果がありません
          </Text>
        </View>
      ) : (
        <View className="items-center justify-center py-12">
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={48} color={colors.muted} />
          <Text className="text-muted text-center mt-4">
            メモやWebを検索してください
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
}
