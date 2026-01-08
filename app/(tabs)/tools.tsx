import { Text, View, ScrollView, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

interface AITool {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const AI_TOOLS: AITool[] = [
  {
    id: "translate",
    name: "翻訳",
    description: "複数言語への翻訳",
    icon: "🌐",
    color: "#DBEAFE",
  },
  {
    id: "summarize",
    name: "要約",
    description: "テキストを要約",
    icon: "📝",
    color: "#FEF3C7",
  },
  {
    id: "verify",
    name: "検証",
    description: "事実確認とエビデンス",
    icon: "✓",
    color: "#DCFCE7",
  },
  {
    id: "lateral",
    name: "水平思考",
    description: "関連情報を検索",
    icon: "💡",
    color: "#E9D5FF",
  },
  {
    id: "edit",
    name: "自動編集",
    description: "文法・スタイル改善",
    icon: "✏️",
    color: "#FCE7F3",
  },
  {
    id: "web",
    name: "Web検索",
    description: "Web上の情報を検索・要約",
    icon: "🔍",
    color: "#FED7AA",
  },
];

export default function ToolsScreen() {
  const colors = useColors();
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const renderToolCard = (tool: AITool) => (
    <Pressable
      key={tool.id}
      onPress={() => setSelectedTool(tool.id)}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="mb-4"
    >
      <View
        style={{ backgroundColor: tool.color }}
        className="p-6 rounded-lg items-center"
      >
        <Text className="text-4xl mb-3">{tool.icon}</Text>
        <Text className="text-lg font-semibold text-foreground mb-1">
          {tool.name}
        </Text>
        <Text className="text-sm text-muted text-center">
          {tool.description}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <Text className="text-2xl font-bold text-foreground mb-2">
          AI ツール
        </Text>
        <Text className="text-sm text-muted mb-6">
          メモを分析・改善するAI機能
        </Text>

        {/* Tools Grid */}
        <View>
          {AI_TOOLS.map((tool) => renderToolCard(tool))}
        </View>

        {/* Info Section */}
        <View className="bg-primary/10 p-4 rounded-lg mt-6">
          <Text className="text-sm font-semibold text-primary mb-2">
            💡 ヒント
          </Text>
          <Text className="text-sm text-foreground">
            メモを選択してから、各ツールを使用してください。
            複数のツールを組み合わせることで、より効果的な分析が可能です。
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
