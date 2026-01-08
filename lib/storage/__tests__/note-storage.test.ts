import { describe, it, expect, beforeEach, vi } from "vitest";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { noteStorage } from "../note-storage";
import { Note, NoteColor } from "@/lib/types/note";

// Mock AsyncStorage
vi.mock("@react-native-async-storage/async-storage");

describe("noteStorage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (AsyncStorage.getItem as any).mockResolvedValue(null);
    (AsyncStorage.setItem as any).mockResolvedValue(undefined);
    (AsyncStorage.multiRemove as any).mockResolvedValue(undefined);
  });

  describe("createNote", () => {
    it("should create a new note with default values", async () => {
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const note = await noteStorage.createNote("Test Title", "Test Content");

      expect(note).toBeDefined();
      expect(note.title).toBe("Test Title");
      expect(note.content).toBe("Test Content");
      expect(note.color).toBe("white");
      expect(note.labels).toEqual([]);
      expect(note.isPinned).toBe(false);
      expect(note.isArchived).toBe(false);
    });

    it("should create a note with custom color", async () => {
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const note = await noteStorage.createNote(
        "Title",
        "Content",
        "yellow"
      );

      expect(note.color).toBe("yellow");
    });

    it("should generate unique IDs", async () => {
      (AsyncStorage.setItem as any)
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(undefined);

      const note1 = await noteStorage.createNote("Title 1", "Content 1");
      const note2 = await noteStorage.createNote("Title 2", "Content 2");

      expect(note1.id).not.toBe(note2.id);
    });
  });

  describe("updateNote", () => {
    it("should update note properties", async () => {
      const mockNote = {
        id: "test-id",
        title: "Original",
        content: "Original Content",
        color: "white",
        labels: [],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any).mockResolvedValueOnce(
        JSON.stringify([mockNote])
      );
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const updated = await noteStorage.updateNote("test-id", {
        title: "Updated",
        color: "yellow",
      });

      expect(updated).toBeDefined();
      expect(updated?.title).toBe("Updated");
      expect(updated?.color).toBe("yellow");
    });

    it("should return null for non-existent note", async () => {
      (AsyncStorage.getItem as any).mockResolvedValueOnce(
        JSON.stringify([])
      );

      const result = await noteStorage.updateNote("non-existent", {
        title: "New",
      });

      expect(result).toBeNull();
    });
  });

  describe("deleteNote", () => {
    it("should delete a note", async () => {
      const mockNote = {
        id: "test-id",
        title: "To Delete",
        content: "Content",
        color: "white",
        labels: [],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any).mockResolvedValueOnce(
        JSON.stringify([mockNote])
      );
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const result = await noteStorage.deleteNote("test-id");

      expect(result).toBe(true);
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });
  });

  describe("addTag", () => {
    it("should add a tag to a note", async () => {
      const mockNote = {
        id: "test-id",
        title: "Test",
        content: "Content",
        color: "white",
        labels: [],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any)
        .mockResolvedValueOnce(JSON.stringify([mockNote]))
        .mockResolvedValueOnce(JSON.stringify([mockNote]));
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const updated = await noteStorage.addTag("test-id", "important");

      expect(updated?.labels).toEqual(["important"]);
    });

    it("should not add duplicate tags", async () => {
      const mockNote = {
        id: "test-id",
        title: "Test",
        content: "Content",
        color: "white",
        labels: ["important"],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any)
        .mockResolvedValueOnce(JSON.stringify([mockNote]))
        .mockResolvedValueOnce(JSON.stringify([mockNote]));
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const updated = await noteStorage.addTag("test-id", "important");

      expect(updated?.labels.filter((l) => l === "important").length).toBe(1);
    });
  });

  describe("togglePin", () => {
    it("should toggle pin status", async () => {
      const mockNote = {
        id: "test-id",
        title: "Test",
        content: "Content",
        color: "white",
        labels: [],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any)
        .mockResolvedValueOnce(JSON.stringify([mockNote]))
        .mockResolvedValueOnce(JSON.stringify([mockNote]));
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const updated = await noteStorage.togglePin("test-id");

      expect(updated?.isPinned).toBe(true);
    });
  });

  describe("toggleArchive", () => {
    it("should toggle archive status", async () => {
      const mockNote = {
        id: "test-id",
        title: "Test",
        content: "Content",
        color: "white",
        labels: [],
        images: [],
        attachments: [],
        isPinned: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        checklist: [],
      };

      (AsyncStorage.getItem as any)
        .mockResolvedValueOnce(JSON.stringify([mockNote]))
        .mockResolvedValueOnce(JSON.stringify([mockNote]));
      (AsyncStorage.setItem as any).mockResolvedValueOnce(undefined);

      const updated = await noteStorage.toggleArchive("test-id");

      expect(updated?.isArchived).toBe(true);
    });
  });
});
