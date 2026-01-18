import {
  ScrollView,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState, useRef, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { ChatEngine } from "@/lib/ai/chat-engine";
import { ChatMessage, SearchResult } from "@/lib/types/chat";
import { Note } from "@/lib/types/note";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";

// モックデータ
const MOCK_NOTES: Note[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ。Phase 1-3は完了。",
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
    content: "- 牛乳\n- パン\n- 卵\n- チーズ",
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
    content: "Q1目標について議論。AI機能の優先度を確認。",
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

export default function AIChatScreen() {
  const colors = useColors();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "こんにちは！AIチャットアシスタントです。メモの検索や編集をお手伝いします。\n\n「プロジェクトメモを探して」「このメモを要約して」など、自然言語でリクエストしてください。",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [chatEngine] = useState(() => new ChatEngine(MOCK_NOTES));
  const [selectedSearchResults, setSelectedSearchResults] = useState<
    SearchResult[]
  >([]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    // ユーザーメッセージを追加
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: inputText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    // AIの応答を生成
    try {
      const response = await chatEngine.processUserMessage(
        inputText,
        messages
      );

      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: response.response,
        timestamp: new Date(),
        metadata: {
          noteIds: response.searchResults?.map((r) => r.noteId),
        },
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (response.searchResults) {
        setSelectedSearchResults(response.searchResults);
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "申し訳ありません。エラーが発生しました。",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }

    // スクロール
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const renderMessage = (msg: ChatMessage, index: number) => {
    const isUser = msg.role === "user";

    return (
      <Animated.View
        key={msg.id}
        entering={FadeIn.delay(index * 50)}
        className={`px-4 py-2 ${isUser ? "items-end" : "items-start"}`}
      >
        <View
          className={`max-w-xs rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-primary rounded-br-none"
              : "bg-surface rounded-bl-none"
          }`}
        >
          <Text
            className={`text-base leading-relaxed ${
              isUser ? "text-white" : "text-foreground"
            }`}
          >
            {msg.content}
          </Text>
          <Text
            className={`text-xs mt-1 ${
              isUser ? "text-white/70" : "text-muted"
            }`}
          >
            {msg.timestamp.toLocaleTimeString("ja-JP", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
      </Animated.View>
    );
  };

  const renderSearchResult = (result: SearchResult, index: number) => (
    <Animated.View
      key={result.noteId}
      entering={SlideInDown.delay(index * 50)}
      className="px-4 py-2"
    >
      <Pressable
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        className="bg-surface rounded-lg p-3 border border-border"
      >
        <View className="flex-row items-start justify-between mb-2">
          <Text className="text-sm font-semibold text-foreground flex-1">
            {result.title}
          </Text>
          <Text className="text-xs font-medium text-primary ml-2">
            {Math.round(result.relevanceScore * 100)}%
          </Text>
        </View>
        <Text className="text-xs text-muted mb-2 leading-relaxed">
          {result.content}
        </Text>
        <View className="flex-row gap-1">
          {result.matchedFields.map((field) => (
            <View key={field} className="bg-primary/20 rounded px-2 py-1">
              <Text className="text-xs font-medium text-primary">
                {field === "title"
                  ? "タイトル"
                  : field === "content"
                  ? "内容"
                  : "タグ"}
              </Text>
            </View>
          ))}
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <ScreenContainer className="p-0">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <Text className="text-3xl font-bold text-foreground">
            AIチャット
          </Text>
          <Text className="text-sm text-muted mt-1">
            メモを検索・編集
          </Text>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          className="flex-1"
          contentContainerStyle={{ paddingVertical: 12 }}
        >
          {messages.map((msg, idx) => renderMessage(msg, idx))}

          {/* Search Results */}
          {selectedSearchResults.length > 0 && (
            <View className="px-4 py-3">
              <Text className="text-sm font-semibold text-muted mb-2">
                検索結果
              </Text>
              {selectedSearchResults.map((result, idx) =>
                renderSearchResult(result, idx)
              )}
            </View>
          )}

          {isLoading && (
            <View className="px-4 py-3 items-start">
              <View className="bg-surface rounded-2xl rounded-bl-none px-4 py-3">
                <Text className="text-sm text-muted">
                  考え中<Text className="animate-pulse">...</Text>
                </Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Area */}
        <View className="px-4 py-3 border-t border-border">
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
            className="flex-row items-center rounded-full px-4 py-3 border"
          >
            <TextInput
              placeholder="メモを検索・編集..."
              placeholderTextColor={colors.muted}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSendMessage}
              returnKeyType="send"
              multiline
              maxLength={500}
              className="flex-1 text-foreground text-base"
              editable={!isLoading}
            />
            <Pressable
              onPress={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              style={({ pressed }) => [
                {
                  opacity:
                    pressed && inputText.trim() && !isLoading ? 0.7 : 1,
                },
              ]}
              className="ml-2"
            >
              <Text className="text-2xl">
                {isLoading ? "⏳" : "➤"}
              </Text>
            </Pressable>
          </View>
          <Text className="text-xs text-muted mt-2">
            💡 「プロジェクトメモを探して」「このメモを要約して」など自然言語で入力
          </Text>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
