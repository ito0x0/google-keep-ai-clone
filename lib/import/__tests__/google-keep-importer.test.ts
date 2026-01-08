import { describe, it, expect, beforeEach } from "vitest";
import { googleKeepImporter } from "../google-keep-importer";

describe("googleKeepImporter", () => {
  beforeEach(() => {
    // Setup if needed
  });

  describe("parseGoogleKeepJSON", () => {
    // Tests for JSON parsing
    it("should parse valid JSON", () => {
      const json = JSON.stringify([
        {
          title: "Test Note",
          textContent: "Test Content",
        },
      ]);

      const result = googleKeepImporter.parseGoogleKeepJSON(json);

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(1);
      expect(result[0].title).toBe("Test Note");
    });

    it("should handle single object", () => {
      const json = JSON.stringify({
        title: "Single Note",
        textContent: "Content",
      });

      const result = googleKeepImporter.parseGoogleKeepJSON(json);

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(1);
    });

    it("should throw on invalid JSON", () => {
      expect(() => {
        googleKeepImporter.parseGoogleKeepJSON("invalid json");
      }).toThrow();
    });
  });

  describe("convertToNote", () => {
    // Tests for Google Keep format conversion
    it("should convert Google Keep note to internal format", () => {
      const keepNote = {
        title: "Test",
        textContent: "Content",
        color: "YELLOW",
        labels: [{ name: "important" }],
        isPinned: true,
      };

      const note = googleKeepImporter.convertToNote(keepNote);

      expect(note.title).toBe("Test");
      expect(note.content).toBe("Content");
      expect(note.color).toBe("yellow");
      expect(note.labels).toContain("important");
      expect(note.isPinned).toBe(true);
    });

    it("should use default color if not specified", () => {
      const keepNote = {
        title: "Test",
        textContent: "Content",
      };

      const note = googleKeepImporter.convertToNote(keepNote);

      expect(note.color).toBe("white");
    });

    it("should parse timestamps correctly", () => {
      const now = Date.now();
      const usec = now * 1000;

      const keepNote = {
        title: "Test",
        textContent: "Content",
        createdTimestampUsec: usec.toString(),
        userEditedTimestampUsec: usec.toString(),
      };

      const note = googleKeepImporter.convertToNote(keepNote);

      expect(note.createdAt.getTime()).toBeCloseTo(now, -2);
      expect(note.updatedAt.getTime()).toBeCloseTo(now, -2);
    });

    it("should handle checklist items", () => {
      const keepNote = {
        title: "Checklist",
        textContent: "Content",
        checklist: [
          { text: "Item 1", isChecked: false },
          { text: "Item 2", isChecked: true },
        ],
      };

      const note = googleKeepImporter.convertToNote(keepNote);

      expect(note.checklist.length).toBe(2);
      expect(note.checklist[0].text).toBe("Item 1");
      expect(note.checklist[0].isChecked).toBe(false);
      expect(note.checklist[1].isChecked).toBe(true);
    });
  });

  describe("validateGoogleKeepFile", () => {
    // Note: Import tests are focused on data conversion, not storage operations
    it("should validate correct file format", () => {
      const json = JSON.stringify([
        {
          title: "Test",
          textContent: "Content",
        },
      ]);

      const result = googleKeepImporter.validateGoogleKeepFile(json);

      expect(result.valid).toBe(true);
      expect(result.noteCount).toBe(1);
      expect(result.errors.length).toBe(0);
    });

    it("should reject invalid JSON", () => {
      const result = googleKeepImporter.validateGoogleKeepFile("invalid");

      expect(result.valid).toBe(false);
      expect(result.noteCount).toBe(0);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it("should count notes correctly", () => {
      const json = JSON.stringify([
        { title: "Note 1" },
        { title: "Note 2" },
        { title: "Note 3" },
      ]);

      const result = googleKeepImporter.validateGoogleKeepFile(json);

      expect(result.noteCount).toBe(3);
    });
  });
});
