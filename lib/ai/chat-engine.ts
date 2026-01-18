/**
 * AIチャット検索・編集エンジン
 * 自然言語でメモを検索し、編集提案を生成する
 */

import { Note } from "@/lib/types/note";
import {
  ChatMessage,
  EditSuggestion,
  SearchResult,
  AISearchQuery,
} from "@/lib/types/chat";

export class ChatEngine {
  private notes: Note[] = [];

  constructor(notes: Note[] = []) {
    this.notes = notes;
  }

  /**
   * 自然言語クエリからメモを検索
   */
  async searchNotes(query: string): Promise<SearchResult[]> {
    const queryLower = query.toLowerCase();
    const results: SearchResult[] = [];

    for (const note of this.notes) {
      if (note.isArchived) continue;

      // タイトルマッチ
      const titleMatch = note.title.toLowerCase().includes(queryLower);
      // コンテンツマッチ
      const contentMatch = note.content.toLowerCase().includes(queryLower);
      // タグマッチ
      const tagMatch = note.labels.some((label) =>
        label.toLowerCase().includes(queryLower)
      );

      if (titleMatch || contentMatch || tagMatch) {
        const matchedFields: ("title" | "content" | "tags")[] = [];
        if (titleMatch) matchedFields.push("title");
        if (contentMatch) matchedFields.push("content");
        if (tagMatch) matchedFields.push("tags");

        // 関連度スコアを計算
        let relevanceScore = 0;
        if (titleMatch) relevanceScore += 0.5;
        if (contentMatch) relevanceScore += 0.3;
        if (tagMatch) relevanceScore += 0.2;

        results.push({
          noteId: note.id,
          title: note.title,
          content: note.content.substring(0, 100),
          relevanceScore: Math.min(relevanceScore, 1),
          matchedFields,
        });
      }
    }

    // 関連度スコアでソート
    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  /**
   * ユーザーのメッセージを解析し、適切な応答を生成
   */
  async processUserMessage(
    userMessage: string,
    conversationContext: ChatMessage[] = []
  ): Promise<{
    response: string;
    searchResults?: SearchResult[];
    editSuggestions?: EditSuggestion[];
  }> {
    // メッセージの意図を判定
    const intent = this.detectIntent(userMessage);

    switch (intent) {
      case "search":
        return await this.handleSearch(userMessage);
      case "edit":
        return await this.handleEdit(userMessage, conversationContext);
      case "help":
        return this.handleHelp();
      default:
        return this.handleDefault(userMessage);
    }
  }

  /**
   * メッセージの意図を検出
   */
  private detectIntent(
    message: string
  ): "search" | "edit" | "help" | "default" {
    const lower = message.toLowerCase();

    if (
      lower.includes("検索") ||
      lower.includes("探") ||
      lower.includes("見つけ") ||
      lower.includes("どこ") ||
      lower.includes("ある") ||
      lower.includes("あります")
    ) {
      return "search";
    }

    if (
      lower.includes("編集") ||
      lower.includes("変更") ||
      lower.includes("修正") ||
      lower.includes("改善") ||
      lower.includes("書き換え")
    ) {
      return "edit";
    }

    if (
      lower.includes("ヘルプ") ||
      lower.includes("使い方") ||
      lower.includes("何ができる")
    ) {
      return "help";
    }

    return "default";
  }

  /**
   * 検索リクエストを処理
   */
  private async handleSearch(userMessage: string): Promise<{
    response: string;
    searchResults: SearchResult[];
  }> {
    // クエリを抽出（簡易版）
    let query = userMessage
      .replace(/検索|探|見つけ|どこ|を|して|ください/g, "")
      .trim();
    
    // クエリが空の場合は元のメッセージを使用
    if (!query) {
      query = userMessage;
    }

    const results = await this.searchNotes(query);

    if (results.length === 0) {
      return {
        response: `「${query}」に関するメモは見つかりませんでした。別のキーワードで試してください。\n\n**保存されているメモ:**\n${this.notes.map((n) => `- ${n.title}`).join("\n")}`,
        searchResults: [],
      };
    }

    const resultSummary = results
      .slice(0, 5)
      .map(
        (r, i) =>
          `${i + 1}. **${r.title}** (関連度: ${Math.round(r.relevanceScore * 100)}%)`
      )
      .join("\n");

    return {
      response: `「${query}」に関連するメモが${results.length}件見つかりました:\n\n${resultSummary}\n\n詳細は下記の検索結果をご覧ください。`,
      searchResults: results,
    };
  }

  /**
   * 編集リクエストを処理
   */
  private async handleEdit(
    userMessage: string,
    conversationContext: ChatMessage[]
  ): Promise<{
    response: string;
    editSuggestions?: EditSuggestion[];
  }> {
    // 前のメッセージから対象メモを特定
    let targetNoteId: string | null = null;

    for (let i = conversationContext.length - 1; i >= 0; i--) {
      const msg = conversationContext[i];
      if (msg.metadata?.noteIds && msg.metadata.noteIds.length > 0) {
        targetNoteId = msg.metadata.noteIds[0];
        break;
      }
    }

    if (!targetNoteId) {
      return {
        response:
          "編集対象のメモを特定できませんでした。先に検索してメモを選択してください。",
      };
    }

    const note = this.notes.find((n) => n.id === targetNoteId);
    if (!note) {
      return {
        response: "メモが見つかりません。",
      };
    }

    // 編集提案を生成（簡易版）
    const suggestion: EditSuggestion = {
      noteId: note.id,
      originalContent: note.content,
      suggestedContent: this.generateEditSuggestion(
        note.content,
        userMessage
      ),
      reason: "ユーザーのリクエストに基づいて編集を提案しました",
      confidence: 0.8,
    };

    return {
      response: `メモ「${note.title}」の編集を提案しました。確認して適用してください。`,
      editSuggestions: [suggestion],
    };
  }

  /**
   * ヘルプリクエストを処理
   */
  private handleHelp(): {
    response: string;
  } {
    return {
      response: `**AI チャットでできること:**

🔍 **メモ検索** - 「プロジェクトのメモを探して」など自然言語で検索
✏️ **メモ編集** - 「このメモを要約して」「文法を直して」など編集を提案
📝 **情報取得** - メモの内容について質問
🏷️ **タグ管理** - タグでメモを整理

**使用例:**
- 「2024年の会議メモを検索」
- 「このメモを要約して」
- 「プロジェクト計画メモはどこ？」`,
    };
  }

  /**
   * デフォルトリクエストを処理
   */
  private handleDefault(userMessage: string): {
    response: string;
  } {
    return {
      response: `申し訳ありません。「${userMessage}」というリクエストは理解できませんでした。\n\nメモの検索や編集についてお手伝いできます。「ヘルプ」と入力して使い方を確認してください。`,
    };
  }

  /**
   * 編集提案を生成（簡易版）
   */
  private generateEditSuggestion(
    originalContent: string,
    editRequest: string
  ): string {
    // 実装は簡易版 - 実際にはLLMを使用する
    const lower = editRequest.toLowerCase();

    if (lower.includes("要約")) {
      return originalContent.substring(0, 50) + "...";
    }

    if (lower.includes("大文字") || lower.includes("大文")) {
      return originalContent.toUpperCase();
    }

    if (lower.includes("小文字") || lower.includes("小文")) {
      return originalContent.toLowerCase();
    }

    return originalContent;
  }

  /**
   * メモを更新
   */
  updateNotes(notes: Note[]): void {
    this.notes = notes;
  }

  /**
   * チャットメッセージを作成
   */
  createMessage(
    id: string,
    role: "user" | "assistant",
    content: string,
    metadata?: ChatMessage["metadata"]
  ): ChatMessage {
    return {
      id,
      role,
      content,
      timestamp: new Date(),
      metadata,
    };
  }
}
