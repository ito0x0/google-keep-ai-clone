import AsyncStorage from "@react-native-async-storage/async-storage";
import { Note, NoteColor, ChecklistItem, NoteImage, NoteAttachment } from "@/lib/types/note";

const NOTES_KEY = "ai_keep_notes";
const TAGS_KEY = "ai_keep_tags";

/**
 * メモストレージ管理
 */
export const noteStorage = {
  /**
   * すべてのメモを取得
   */
  async getAllNotes(): Promise<Note[]> {
    try {
      const data = await AsyncStorage.getItem(NOTES_KEY);
      if (!data) return [];
      const notes = JSON.parse(data) as Note[];
      return notes.map((note) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
    } catch (error) {
      console.error("Failed to get notes:", error);
      return [];
    }
  },

  /**
   * 単一のメモを取得
   */
  async getNote(id: string): Promise<Note | null> {
    try {
      const notes = await this.getAllNotes();
      return notes.find((note) => note.id === id) || null;
    } catch (error) {
      console.error("Failed to get note:", error);
      return null;
    }
  },

  /**
   * メモを作成
   */
  async createNote(
    title: string,
    content: string,
    color: NoteColor = "white"
  ): Promise<Note> {
    const note: Note = {
      id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title,
      content,
      color,
      labels: [],
      images: [],
      attachments: [],
      isPinned: false,
      isArchived: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      checklist: [],
    };

    const notes = await this.getAllNotes();
    notes.push(note);
    await this.saveNotes(notes);
    return note;
  },

  /**
   * メモを更新
   */
  async updateNote(id: string, updates: Partial<Note>): Promise<Note | null> {
    const notes = await this.getAllNotes();
    const index = notes.findIndex((note) => note.id === id);

    if (index === -1) return null;

    const updatedNote: Note = {
      ...notes[index],
      ...updates,
      id: notes[index].id,
      createdAt: notes[index].createdAt,
      updatedAt: new Date(),
    };

    notes[index] = updatedNote;
    await this.saveNotes(notes);
    return updatedNote;
  },

  /**
   * メモを削除
   */
  async deleteNote(id: string): Promise<boolean> {
    try {
      const notes = await this.getAllNotes();
      const filtered = notes.filter((note) => note.id !== id);
      await this.saveNotes(filtered);
      return true;
    } catch (error) {
      console.error("Failed to delete note:", error);
      return false;
    }
  },

  /**
   * タグを追加
   */
  async addTag(noteId: string, tag: string): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    if (!note.labels.includes(tag)) {
      note.labels.push(tag);
      return this.updateNote(noteId, { labels: note.labels });
    }
    return note;
  },

  /**
   * タグを削除
   */
  async removeTag(noteId: string, tag: string): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    note.labels = note.labels.filter((label) => label !== tag);
    return this.updateNote(noteId, { labels: note.labels });
  },

  /**
   * タグでメモをフィルタリング
   */
  async getNotesByTag(tag: string): Promise<Note[]> {
    const notes = await this.getAllNotes();
    return notes.filter((note) => note.labels.includes(tag));
  },

  /**
   * すべてのタグを取得
   */
  async getAllTags(): Promise<string[]> {
    const notes = await this.getAllNotes();
    const tags = new Set<string>();
    notes.forEach((note) => {
      note.labels.forEach((label) => tags.add(label));
    });
    return Array.from(tags).sort();
  },

  /**
   * チェックリスト項目を追加
   */
  async addChecklistItem(
    noteId: string,
    text: string
  ): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    const item: ChecklistItem = {
      id: `item_${Date.now()}`,
      text,
      isChecked: false,
    };

    note.checklist.push(item);
    return this.updateNote(noteId, { checklist: note.checklist });
  },

  /**
   * チェックリスト項目を更新
   */
  async updateChecklistItem(
    noteId: string,
    itemId: string,
    updates: Partial<ChecklistItem>
  ): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    const itemIndex = note.checklist.findIndex((item) => item.id === itemId);
    if (itemIndex === -1) return null;

    note.checklist[itemIndex] = {
      ...note.checklist[itemIndex],
      ...updates,
    };

    return this.updateNote(noteId, { checklist: note.checklist });
  },

  /**
   * 画像を追加
   */
  async addImage(noteId: string, image: NoteImage): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    note.images.push(image);
    return this.updateNote(noteId, { images: note.images });
  },

  /**
   * 画像を削除
   */
  async removeImage(noteId: string, imageId: string): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    note.images = note.images.filter((img) => img.id !== imageId);
    return this.updateNote(noteId, { images: note.images });
  },

  /**
   * ピン留め/解除
   */
  async togglePin(noteId: string): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    return this.updateNote(noteId, { isPinned: !note.isPinned });
  },

  /**
   * アーカイブ/解除
   */
  async toggleArchive(noteId: string): Promise<Note | null> {
    const note = await this.getNote(noteId);
    if (!note) return null;

    return this.updateNote(noteId, { isArchived: !note.isArchived });
  },

  /**
   * 内部用：メモを保存
   */
  async saveNotes(notes: Note[]): Promise<void> {
    try {
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error("Failed to save notes:", error);
      throw error;
    }
  },

  /**
   * すべてのデータをクリア
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([NOTES_KEY, TAGS_KEY]);
    } catch (error) {
      console.error("Failed to clear storage:", error);
      throw error;
    }
  },
};
