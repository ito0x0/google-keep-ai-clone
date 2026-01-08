import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { SPACING } from "@/lib/design/golden-ratio";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

interface AITool {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

const AI_TOOLS: AITool[] = [
  {
    id: "search",
    icon: "🔍",
    title: "AI検索",
    description: "メモを高度に検索",
    color: "#4F46E5",
  },
  {
    id: "translate",
    icon: "🌐",
    title: "翻訳",
    description: "別言語に翻訳",
    color: "#7C3AED",
  },
  {
    id: "summarize",
    icon: "📝",
    title: "要約",
    description: "長いメモを要約",
    color: "#EC4899",
  },
  {
    id: "verify",
    icon: "✓",
    title: "検証",
    description: "信頼性を確認",
    color: "#10B981",
  },
  {
    id: "web-search",
    icon: "🌍",
    title: "Web検索",
    description: "ネット検索・要約",
    color: "#F59E0B",
  },
  {
    id: "lateral",
    icon: "💡",
    title: "水平思考",
    description: "新しい視点を提案",
    color: "#06B6D4",
  },
];

export default function AIToolsScreen() {
  const colors = useColors();
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleToolPress = (toolId: string) => {
    setSelectedTool(toolId);
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 1500);
  };

  const renderToolCard = ({ item, index }: { item: AITool; index: number }) => (
    <Animated.View
      entering={ZoomIn.delay(index * 50)}
      className="flex-1 min-w-[48%]"
    >
      <Pressable
        onPress={() => handleToolPress(item.id)}
        disabled={isProcessing}
        style={({ pressed }) => [
          {
            opacity:
              pressed ? 0.85 : isProcessing && selectedTool !== item.id ? 0.5 : 1,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          },
        ]}
        className="rounded-2xl overflow-hidden"
      >
        <View
          style={{
            backgroundColor: item.color,
            shadowColor: item.color,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 3,
          }}
          className="p-3 rounded-2xl items-center justify-center min-h-[130px]"
        >
          <Text className="text-4xl mb-2">{item.icon}</Text>
          <Text className="text-white font-bold text-center text-sm mb-1">
            {item.title}
          </Text>
          <Text className="text-white/80 text-xs text-center leading-tight">
            {item.description}
          </Text>

          {selectedTool === item.id && isProcessing && (
            <View className="mt-2">
              <Text className="text-white text-xs font-semibold">処理中...</Text>
            </View>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <ScreenContainer className="p-0">
      <View className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <Text className="text-3xl font-bold text-foreground">
            AIツール
          </Text>
          <Text className="text-sm text-muted mt-1">
            メモを強化する6つのAI機能
          </Text>
        </View>

        {/* Tools Grid - 2列レイアウト */}
        <View className="flex-1 px-4 py-3">
          <FlatList
            data={AI_TOOLS}
            renderItem={({ item, index }) => renderToolCard({ item, index })}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 12 }}
          />
        </View>

        {/* Info Section */}
        <View className="px-4 py-3 border-t border-border">
          <Text className="text-xs font-semibold text-muted uppercase mb-2">
            💡 使い方
          </Text>
          <View className="bg-surface rounded-lg p-3">
            <Text className="text-xs text-muted leading-relaxed">
              メモを選択してから、上記のツールをタップしてください。AIが自動的にメモを処理します。
            </Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
