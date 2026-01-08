/**
 * Google Keep互換のメモデータ構造
 */

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  labels: string[];
  images: NoteImage[];
  attachments: NoteAttachment[];
  isPinned: boolean;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
  checklist: ChecklistItem[];
}

export type NoteColor = "yellow" | "pink" | "blue" | "green" | "purple" | "gray" | "white";

export interface NoteImage {
  id: string;
  url: string;
  description?: string;
  text?: string; // OCR extracted text
}

export interface NoteAttachment {
  id: string;
  url: string;
  name: string;
  mimeType: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isChecked: boolean;
}

/**
 * Google Takeout JSONフォーマット互換
 */
export interface GoogleKeepExport {
  title: string;
  textContent?: string;
  color?: string;
  labels?: Array<{ name: string }>;
  images?: Array<{
    url: string;
    mimeType: string;
  }>;
  attachments?: Array<{
    url: string;
    mimeType: string;
  }>;
  isArchived?: boolean;
  isPinned?: boolean;
  createdTimestampUsec?: string;
  userEditedTimestampUsec?: string;
  checklist?: Array<{
    text: string;
    isChecked: boolean;
  }>;
}

/**
 * カラーマッピング
 */
export const COLOR_MAP: Record<string, NoteColor> = {
  DEFAULT: "white",
  YELLOW: "yellow",
  PINK: "pink",
  BLUE: "blue",
  GREEN: "green",
  PURPLE: "purple",
  GRAY: "gray",
};

/**
 * カラーコード
 */
export const COLOR_CODES: Record<NoteColor, string> = {
  yellow: "#FEF3C7",
  pink: "#FCE7F3",
  blue: "#DBEAFE",
  green: "#DCFCE7",
  purple: "#E9D5FF",
  gray: "#F3F4F6",
  white: "#FFFFFF",
};
