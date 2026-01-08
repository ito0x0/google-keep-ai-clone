import { Note, GoogleKeepExport, COLOR_MAP, NoteColor } from "../types/note";
import { noteStorage } from "../storage/note-storage";

/**
 * Google Keepエクスポートファイルのインポーター
 */
export const googleKeepImporter = {
  /**
   * Google Takeout JSONをパース
   */
  parseGoogleKeepJSON(jsonString: string): GoogleKeepExport[] {
    try {
      const data = JSON.parse(jsonString);
      // Google Takeoutは配列またはオブジェクトの場合がある
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.error("Failed to parse JSON:", error);
      throw new Error("Invalid JSON format");
    }
  },

  /**
   * Google KeepエクスポートをNote形式に変換
   */
  convertToNote(keepNote: GoogleKeepExport): Note {
    const colorKey = keepNote.color || "DEFAULT";
    const color: NoteColor = COLOR_MAP[colorKey] || "white";

    // タイムスタンプを日付に変換（Google形式: マイクロ秒）
    const parseTimestamp = (usecStr?: string): Date => {
      if (!usecStr) return new Date();
      const timestamp = parseInt(usecStr, 10);
      return new Date(timestamp / 1000); // マイクロ秒からミリ秒に変換
    };

    const note: Note = {
      id: `imported_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: keepNote.title || "",
      content: keepNote.textContent || "",
      color,
      labels: keepNote.labels?.map((label) => label.name) || [],
      images: keepNote.images?.map((img, idx) => ({
        id: `img_${idx}`,
        url: img.url,
        mimeType: img.mimeType,
      })) || [],
      attachments: keepNote.attachments?.map((att, idx) => ({
        id: `att_${idx}`,
        url: att.url,
        name: `attachment_${idx}`,
        mimeType: att.mimeType,
      })) || [],
      isPinned: keepNote.isPinned || false,
      isArchived: keepNote.isArchived || false,
      createdAt: parseTimestamp(keepNote.createdTimestampUsec),
      updatedAt: parseTimestamp(keepNote.userEditedTimestampUsec),
      checklist: keepNote.checklist?.map((item, idx) => ({
        id: `check_${idx}`,
        text: item.text,
        isChecked: item.isChecked,
      })) || [],
    };

    return note;
  },

  /**
   * Google Keepファイルをインポート
   */
  async importNotes(
    jsonString: string,
    onProgress?: (current: number, total: number) => void
  ): Promise<{ imported: number; failed: number; errors: string[] }> {
    try {
      const keepNotes = this.parseGoogleKeepJSON(jsonString);
      let imported = 0;
      let failed = 0;
      const errors: string[] = [];

      for (let i = 0; i < keepNotes.length; i++) {
        try {
          const note = this.convertToNote(keepNotes[i]);
          await noteStorage.saveNotes([note]);
          imported++;
        } catch (error) {
          failed++;
          errors.push(
            `Failed to import note ${i + 1}: ${error instanceof Error ? error.message : String(error)}`
          );
        }

        if (onProgress) {
          onProgress(i + 1, keepNotes.length);
        }
      }

      return { imported, failed, errors };
    } catch (error) {
      throw new Error(
        `Import failed: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  },

  /**
   * ファイルからインポート
   */
  async importFromFile(
    fileContent: string,
    onProgress?: (current: number, total: number) => void
  ): Promise<{ imported: number; failed: number; errors: string[] }> {
    return this.importNotes(fileContent, onProgress);
  },

  /**
   * インポート前の検証
   */
  validateGoogleKeepFile(jsonString: string): {
    valid: boolean;
    noteCount: number;
    errors: string[];
  } {
    try {
      const keepNotes = this.parseGoogleKeepJSON(jsonString);
      const errors: string[] = [];

      if (!Array.isArray(keepNotes) && typeof keepNotes !== "object") {
        errors.push("Invalid file format: expected array or object");
        return { valid: false, noteCount: 0, errors };
      }

      const notes = Array.isArray(keepNotes) ? keepNotes : [keepNotes];

      // 基本的な検証
      notes.forEach((note, idx) => {
        if (typeof note !== "object") {
          errors.push(`Note ${idx + 1}: invalid format`);
        }
      });

      return {
        valid: errors.length === 0,
        noteCount: notes.length,
        errors,
      };
    } catch (error) {
      return {
        valid: false,
        noteCount: 0,
        errors: [error instanceof Error ? error.message : String(error)],
      };
    }
  },
};
