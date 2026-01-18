import { describe, it, expect, beforeEach } from "vitest";
import { ChatEngine } from "../chat-engine";
import { Note } from "@/lib/types/note";

const mockNotes: Note[] = [
  {
    id: "1",
    title: "プロジェクト計画",
    content: "AI Keep Drive の実装ロードマップ",
    color: "yellow",
    labels: ["プロジェクト", "計画"],
    images: [],
    attachments: [],
    isPinned: true,
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    checklist: [],
  },
  {
    id: "2",
    title: "買い物リスト",
    content: "牛乳、パン、卵",
    color: "pink",
    labels: ["買い物"],
    images: [],
    attachments: [],
    isPinned: false,
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    checklist: [],
  },
  {
    id: "3",
    title: "会議メモ",
    content: "Q1目標について議論",
    color: "blue",
    labels: ["会議", "重要"],
    images: [],
    attachments: [],
    isPinned: false,
    isArchived: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    checklist: [],
  },
];

describe("ChatEngine", () => {
  let engine: ChatEngine;

  beforeEach(() => {
    engine = new ChatEngine(mockNotes);
  });

  describe("searchNotes", () => {
    it("should find notes by title", async () => {
      const results = await engine.searchNotes("プロジェクト");
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toBe("プロジェクト計画");
    });

    it("should find notes by content", async () => {
      const results = await engine.searchNotes("ロードマップ");
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].noteId).toBe("1");
    });

    it("should find notes by tags", async () => {
      const results = await engine.searchNotes("買い物");
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].noteId).toBe("2");
    });

    it("should not find archived notes", async () => {
      const results = await engine.searchNotes("会議");
      const archivedNote = results.find((r) => r.noteId === "3");
      expect(archivedNote).toBeUndefined();
    });

    it("should return empty array for no matches", async () => {
      const results = await engine.searchNotes("存在しないメモ");
      expect(results.length).toBe(0);
    });

    it("should sort by relevance score", async () => {
      const results = await engine.searchNotes("プロジェクト");
      if (results.length > 1) {
        expect(results[0].relevanceScore).toBeGreaterThanOrEqual(
          results[1].relevanceScore
        );
      }
    });

    it("should return matched fields", async () => {
      const results = await engine.searchNotes("プロジェクト");
      expect(results[0].matchedFields.length).toBeGreaterThan(0);
      expect(results[0].matchedFields).toContain("title");
    });
  });

  describe("processUserMessage", () => {
    it("should return search results for search query", async () => {
      const response = await engine.processUserMessage("買い物を探して");
      expect(response.searchResults).toBeDefined();
      expect(response.searchResults!.length).toBeGreaterThan(0);
      expect(response.searchResults![0].noteId).toBe("2");
    });

    it("should return no results message for empty search", async () => {
      const response = await engine.processUserMessage("xyz を検索");
      expect(response.response).toContain("見つかりません");
      expect(response.searchResults).toBeDefined();
      expect(response.searchResults!.length).toBe(0);
    });

    it("should return help text for help request", async () => {
      const response = await engine.processUserMessage("ヘルプ");
      expect(response.response).toContain("できること");
    });

    it("should handle default messages", async () => {
      const response = await engine.processUserMessage("こんにちは");
      expect(response.response).toBeDefined();
      expect(response.response).toContain("理解できません");
    });

    it("should detect search intent", async () => {
      const response = await engine.processUserMessage("プロジェクトを検索");
      expect(response.searchResults).toBeDefined();
      expect(response.searchResults!.length).toBeGreaterThan(0);
    });

    it("should detect edit intent", async () => {
      const response = await engine.processUserMessage("編集して");
      expect(response.response).toContain("編集");
    });

    it("should detect help intent", async () => {
      const response = await engine.processUserMessage("使い方");
      expect(response.response).toContain("できること");
    });
  });

  describe("createMessage", () => {
    it("should create user message", () => {
      const msg = engine.createMessage("1", "user", "テストメッセージ");
      expect(msg.role).toBe("user");
      expect(msg.content).toBe("テストメッセージ");
      expect(msg.timestamp).toBeInstanceOf(Date);
    });

    it("should create assistant message", () => {
      const msg = engine.createMessage("2", "assistant", "応答メッセージ");
      expect(msg.role).toBe("assistant");
      expect(msg.content).toBe("応答メッセージ");
    });

    it("should support metadata", () => {
      const metadata = { noteIds: ["1", "2"] };
      const msg = engine.createMessage("3", "assistant", "テスト", metadata);
      expect(msg.metadata).toEqual(metadata);
    });
  });

  describe("updateNotes", () => {
    it("should update notes", async () => {
      const newNotes: Note[] = [
        {
          id: "4",
          title: "新しいメモ",
          content: "新しい内容",
          color: "green",
          labels: ["新規"],
          images: [],
          attachments: [],
          isPinned: false,
          isArchived: false,
          createdAt: new Date(),
          updatedAt: new Date(),
          checklist: [],
        },
      ];

      engine.updateNotes(newNotes);
      const results = await engine.searchNotes("新しいメモ");
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].noteId).toBe("4");
    });
  });
});
