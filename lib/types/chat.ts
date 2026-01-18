/**
 * AIチャット関連の型定義
 */

export type ChatMessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  content: string;
  timestamp: Date;
  metadata?: {
    noteIds?: string[];
    searchQuery?: string;
    editSuggestion?: EditSuggestion;
  };
}

export interface EditSuggestion {
  noteId: string;
  originalContent: string;
  suggestedContent: string;
  reason: string;
  confidence: number; // 0-1
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
  title: string; // チャットセッションのタイトル
}

export interface SearchResult {
  noteId: string;
  title: string;
  content: string;
  relevanceScore: number; // 0-1
  matchedFields: ("title" | "content" | "tags" | "labels")[];
}

export interface AISearchQuery {
  query: string;
  filters?: {
    tags?: string[];
    colors?: string[];
    isPinned?: boolean;
    isArchived?: boolean;
    dateRange?: {
      from: Date;
      to: Date;
    };
  };
}
