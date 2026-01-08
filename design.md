# AI Keep Drive - Mobile App Design

## Overview
Google Keepライクなメモアプリで、Google Driveを保存先とし、高度なAI機能を搭載。Google Keepからのエクスポートデータ互換性を持つ。

## Screen List

1. **Home Screen** - メモ一覧表示（グリッド/リスト切り替え）
2. **Note Detail Screen** - メモ編集画面
3. **Search Screen** - AI検索・Web検索機能
4. **AI Tools Screen** - 翻訳、要約、検証、水平思考などのAI機能
5. **Tags Screen** - タグ管理・フィルタリング
6. **Settings Screen** - Google Drive連携、テーマ設定
7. **Import Screen** - Google Keepエクスポートファイルのインポート

## Primary Content and Functionality

### Home Screen
- **Content**: メモカード一覧（付箋型レイアウト）
  - タイトル、プレビューテキスト、タグ、作成日時
  - 背景色（ユーザー選択可能）
  - 画像プレビュー（最初の1枚）
- **Functionality**:
  - メモ作成（新規）
  - メモタップで詳細表示
  - スワイプで削除
  - 長押しで複数選択
  - グリッド/リスト表示切り替え
  - タグによるフィルタリング

### Note Detail Screen
- **Content**:
  - タイトル入力フィールド
  - Markdown対応テキストエディタ
  - 画像・ファイル添付エリア
  - タグ追加/編集
  - 背景色選択
  - チェックリスト表示（Markdown形式）
- **Functionality**:
  - リアルタイム保存（Google Driveへ）
  - Markdown プレビュー切り替え
  - 画像挿入・削除
  - 音声入力
  - AI機能へのクイックアクセス（翻訳、要約、検証、水平思考）

### Search Screen
- **Content**:
  - 検索バー（テキスト入力）
  - AI検索結果（メモ内容、タグ、URL、画像テキスト）
  - Web検索結果（Comet風）
  - 結果の要約表示
- **Functionality**:
  - テキスト検索（AI処理）
  - Web検索（外部API）
  - 検索結果の要約自動生成
  - 類似情報の水平思考検索

### AI Tools Screen
- **Content**:
  - 翻訳ボタン（言語選択）
  - 要約ボタン（長さ選択）
  - 検証ボタン（エビデンス表示）
  - 水平思考ボタン（関連情報検索）
  - 自動編集ボタン（文法・スタイル改善）
  - 結果表示パネル
- **Functionality**:
  - ワンボタンで各機能実行
  - 結果をメモに反映
  - 履歴表示・比較

### Tags Screen
- **Content**:
  - タグ一覧（使用頻度順）
  - タグ別メモ数
  - 新規タグ作成
- **Functionality**:
  - タグ追加/削除/編集
  - タグによるメモフィルタリング

### Settings Screen
- **Content**:
  - Google Drive連携状態
  - テーマ選択（ライト/ダーク）
  - 自動保存間隔設定
  - キャッシュ管理
- **Functionality**:
  - Google Drive認証
  - 手動同期
  - キャッシュクリア

### Import Screen
- **Content**:
  - ファイル選択（Google Keepエクスポート）
  - インポート進捗表示
  - インポート結果サマリー
- **Functionality**:
  - Google Takeout JSON解析
  - メモ・タグ・画像のインポート

## Key User Flows

### Flow 1: メモ作成と保存
1. ホーム画面で「+」ボタンタップ
2. メモ詳細画面で タイトル・内容入力
3. タグ追加、背景色選択
4. 自動保存（Google Driveへ）
5. ホーム画面に戻る

### Flow 2: AI検索
1. 検索画面でテキスト入力
2. AI検索実行（メモ内容・タグ・URL・画像テキスト対象）
3. 結果表示
4. 「水平思考」ボタンで関連情報検索
5. 結果をメモに追加

### Flow 3: メモの自動編集
1. メモ詳細画面で「AI Tools」タップ
2. 「翻訳」「要約」「検証」「自動編集」から選択
3. 処理実行
4. 結果表示
5. 「適用」で元のメモに反映

### Flow 4: Google Keepからの移行
1. 設定画面で「インポート」タップ
2. Google Takeout JSONファイル選択
3. インポート実行
4. メモ・タグ・画像が復元される

## Color Choices

### Primary Palette
- **Primary**: #4F46E5（インディゴ）- AI機能、アクションボタン
- **Background**: #FFFFFF（ライト）/ #0F172A（ダーク）
- **Surface**: #F8FAFC（ライト）/ #1E293B（ダーク）
- **Foreground**: #0F172A（ライト）/ #F1F5F9（ダーク）
- **Muted**: #64748B（グレー）

### Note Background Colors（ユーザー選択可能）
- 黄色: #FEF3C7
- ピンク: #FCE7F3
- 青: #DBEAFE
- 緑: #DCFCE7
- 紫: #E9D5FF
- グレー: #F3F4F6

## Data Structure (Google Keep互換)

### Note Object
```json
{
  "id": "unique-id",
  "title": "メモタイトル",
  "content": "# Markdown形式\n本文内容",
  "color": "yellow|pink|blue|green|purple|gray",
  "labels": ["tag1", "tag2"],
  "images": [
    {
      "id": "image-id",
      "url": "gs://bucket/path",
      "description": "画像説明"
    }
  ],
  "attachments": [
    {
      "id": "file-id",
      "url": "gs://bucket/path",
      "name": "filename.pdf"
    }
  ],
  "isPinned": false,
  "isArchived": false,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z",
  "checklist": [
    {
      "id": "item-1",
      "text": "チェック項目",
      "isChecked": false
    }
  ]
}
```

## AI Features Integration

### 1. AI Chat Search
- メモ内容、タグ、URL、画像テキストを対象
- 自然言語クエリ対応
- 関連度スコア表示

### 2. Web Search & Summarization (Comet風)
- Web検索結果の自動要約
- 複数ソースの統合
- 引用元表示

### 3. Auto-Edit
- 文法チェック
- スタイル改善
- 要点抽出

### 4. Translation
- 多言語対応
- 元のテキスト保持

### 5. Summarization
- 要約長選択（短/中/長）
- 要点抽出

### 6. Verification (Evidence)
- 事実確認
- 出典表示
- 信頼度スコア

### 7. Lateral Thinking
- 主要検索対象に対する類似情報検索
- メモ検索 + Web検索
- 発想支援

## Technical Considerations

### Storage
- **Local**: AsyncStorage（キャッシュ、オフライン対応）
- **Cloud**: Google Drive（永続保存）

### API Integration
- **Google Drive API**: 認証、ファイル読み書き
- **AI API**: テキスト処理、翻訳、要約、検証
- **Web Search API**: Web検索、要約

### Performance
- 画像圧縮（アップロード前）
- 遅延読み込み（メモリ最適化）
- キャッシング戦略

### Offline Support
- ローカルキャッシュ
- 同期キュー
- オフライン表示
