# Scratch AI Generator

AIを使ってScratchプロジェクト（.sb3ファイル）を自動生成するWebアプリケーション

## 🚀 機能

### 完成済み機能
- ✅ **AI生成**: ユーザーのプロンプトからScratchプロジェクトを自動生成
- ✅ **マルチAI対応**: Google Gemini, OpenAI (ChatGPT), Anthropic (Claude)に対応
- ✅ **詳細モデル選択**: 各プロバイダーの複数モデルから選択可能
  - Gemini: 2.0 Flash, 1.5 Pro, 1.5 Flash, 1.5 Flash 8B, 1.0 Pro
  - OpenAI: GPT-4o, GPT-4o Mini, GPT-4 Turbo, GPT-4, GPT-3.5 Turbo, o1, o1 Mini
  - Claude: 3.5 Sonnet, 3.5 Haiku, 3 Opus, 3 Sonnet, 3 Haiku
- ✅ **参考ファイルアップロード**: 既存の.sb3ファイルをAIの参考として使用
- ✅ **JSONエディター**: 生成されたプロジェクトを直接編集可能
- ✅ **AI編集機能**: 既存プロジェクトをAIの指示で編集
- ✅ **SB3エクスポート**: Scratch公式形式でダウンロード
- ✅ **クイックテンプレート**: よくあるプロジェクトパターンをワンクリックで生成
- ✅ **ブロックリファレンス**: 全Scratchブロック一覧表示・プロンプト挿入
- ✅ **設定保存**: APIキーやモデル設定をブラウザに保存

## 📋 使い方

### 1. API設定
1. 使用するAIプロバイダーを選択（Gemini/OpenAI/Anthropic）
2. モデルを選択
3. 対応するAPIキーを入力

### 2. プロジェクト生成
1. 「生成」タブでプロンプトを入力
2. 「生成」ボタンをクリック
3. AIがScratchプロジェクトのJSONを生成

### 3. 編集（オプション）
- JSONエディターで直接編集
- または「AIで編集」で指示を出して編集

### 4. エクスポート
- 「SB3ファイルをダウンロード」でScratch公式形式でダウンロード
- Scratch（scratch.mit.edu）で読み込み可能

## 🔧 技術スタック

- **バックエンド**: Hono (Cloudflare Workers)
- **フロントエンド**: Vanilla JavaScript + Tailwind CSS
- **SB3生成**: JSZip
- **デプロイ**: Cloudflare Pages

## 📁 プロジェクト構造

```
webapp/
├── src/
│   └── index.tsx          # Honoバックエンド（API + HTML）
├── public/
│   └── static/
│       ├── app.js         # フロントエンドロジック
│       └── scratch-blocks-data.js  # Scratchブロック定義データ
├── package.json
├── wrangler.jsonc
├── vite.config.ts
└── tsconfig.json
```

## 🌐 API エンドポイント

| エンドポイント | メソッド | 説明 |
|---------------|---------|------|
| `/` | GET | メインUI |
| `/api/generate` | POST | プロジェクト生成 |
| `/api/edit` | POST | プロジェクト編集 |
| `/api/health` | GET | ヘルスチェック |

## 📊 データモデル

### SB3ファイル構造
- ZIPアーカイブ
- `project.json`: プロジェクトデータ
- アセットファイル: SVG/PNG（コスチューム）、WAV/MP3（サウンド）

### project.json構造
```json
{
  "targets": [/* ステージとスプライト */],
  "monitors": [/* 変数モニター */],
  "extensions": [/* 使用拡張機能 */],
  "meta": { "semver": "3.0.0", ... }
}
```

## 🚀 ローカル開発

```bash
# 依存関係インストール
npm install

# ビルド
npm run build

# 開発サーバー起動
npm run dev:sandbox
```

## 📝 次のステップ（推奨）

1. Scratchビジュアルプレビューの実装
2. より多くのテンプレート追加
3. カスタムスプライト/背景のアップロード機能
4. プロジェクト履歴保存機能

## 🔗 関連リンク

- [Scratch公式サイト](https://scratch.mit.edu/)
- [Scratch File Format](https://en.scratch-wiki.info/wiki/Scratch_File_Format)
