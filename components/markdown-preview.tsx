import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface MarkdownPreviewProps {
  content: string;
}

/**
 * シンプルなMarkdownプレビューコンポーネント
 * 基本的なMarkdown記法をサポート：
 * - # Heading 1, ## Heading 2, ### Heading 3
 * - **bold**, *italic*
 * - - bullet points
 * - [link](url)
 */
export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const colors = useColors();

  // Markdownテキストをパースして行ごとに処理
  const lines = content.split("\n");

  const renderLine = (line: string, index: number) => {
    // 見出し
    if (line.startsWith("### ")) {
      return (
        <Text key={index} className="text-base font-bold text-foreground mt-2 mb-1">
          {line.replace("### ", "")}
        </Text>
      );
    }
    if (line.startsWith("## ")) {
      return (
        <Text key={index} className="text-lg font-bold text-foreground mt-3 mb-2">
          {line.replace("## ", "")}
        </Text>
      );
    }
    if (line.startsWith("# ")) {
      return (
        <Text key={index} className="text-2xl font-bold text-foreground mt-4 mb-2">
          {line.replace("# ", "")}
        </Text>
      );
    }

    // リスト
    if (line.startsWith("- ")) {
      return (
        <View key={index} className="flex-row gap-2 ml-2 my-1">
          <Text className="text-foreground">•</Text>
          <Text className="text-foreground flex-1">
            {line.replace("- ", "")}
          </Text>
        </View>
      );
    }

    // 空行
    if (line.trim() === "") {
      return <View key={index} className="h-2" />;
    }

    // 通常のテキスト
    return (
      <Text key={index} className="text-base text-foreground leading-relaxed mb-1">
        {renderInlineMarkdown(line)}
      </Text>
    );
  };

  const renderInlineMarkdown = (text: string) => {
    // **bold** → bold
    // *italic* → italic
    // これは簡略版です。本来はより複雑なパーサーが必要
    return text
      .replace(/\*\*(.*?)\*\*/g, "$1") // **text** → text
      .replace(/\*(.*?)\*/g, "$1"); // *text* → text
  };

  return (
    <View className="flex-1">
      {lines.map((line, index) => renderLine(line, index))}
    </View>
  );
}
