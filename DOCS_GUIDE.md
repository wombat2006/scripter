# 📚 Scripter ドキュメントガイド

Scripterプロジェクトの全ドキュメントへの総合案内です。

## 🎯 あなたに最適なドキュメント

### 👨‍💻 開発者として使いたい

**目的**: Scripterを使ってスクリプトを生成したい

**推奨ドキュメント**:
1. **[README.md](./README.md)** - 使い方、インストール、基本操作
2. **[examples/README.md](./examples/README.md)** - サンプル使用例

**クイックスタート**:
```bash
cd /ai/prj/scripter
npm install
npm run build
npm run dev
```

### 🔧 プロジェクトを改善したい

**目的**: Scripterのコードベースを理解し、機能を追加したい

**推奨ドキュメント**:
1. **[CLAUDE.md](./CLAUDE.md)** - アーキテクチャ、コーディング規約
2. **[.vscode/HOW_TO_USE.md](./.vscode/HOW_TO_USE.md)** - VSCode開発環境

**クイックスタート**:
```bash
cd /ai/prj/scripter
code .
# F5キーでデバッグ開始
```

### 📖 VSCodeの使い方を学びたい

**目的**: VSCodeでの開発方法を詳しく知りたい

**推奨ドキュメント**:
1. **[.vscode/HOW_TO_USE.md](./.vscode/HOW_TO_USE.md)** - ステップバイステップガイド
2. **[.vscode/INDEX.md](./.vscode/INDEX.md)** - ドキュメント索引
3. **[.vscode/README.md](./.vscode/README.md)** - 設定リファレンス

**クイックスタート**:
```bash
cd /ai/prj/scripter
code .
# 推奨拡張機能をインストール
# F5キーでデバッグ体験
```

## 📂 ドキュメント構造

```
scripter/
├── README.md                          # 📘 メイン: ユーザーガイド
├── CLAUDE.md                          # 🤖 開発者: アーキテクチャ・規約
├── DOCS_GUIDE.md                      # 📚 このファイル: ドキュメント索引
│
├── .vscode/                           # VSCode設定とガイド
│   ├── INDEX.md                       # 📇 VSCodeドキュメント索引
│   ├── HOW_TO_USE.md                  # 📖 ステップバイステップ（835行）
│   ├── README.md                      # 📚 設定リファレンス
│   ├── settings.json                  # ⚙️ エディタ設定
│   ├── launch.json                    # 🐛 デバッグ設定
│   ├── tasks.json                     # 🔨 タスク設定
│   ├── extensions.json                # 🧩 推奨拡張機能
│   └── snippets.code-snippets         # 📝 カスタムスニペット
│
├── examples/
│   └── README.md                      # 💡 サンプル使用例
│
└── src/                               # ソースコード
    ├── cli.ts
    ├── index.ts
    ├── generators/
    ├── wall-bounce/
    ├── types/
    └── utils/
```

## 📖 ドキュメント詳細

### ルートレベル

#### 📘 README.md
**対象**: エンドユーザー、開発者全般
**内容**:
- プロジェクト概要
- インストール手順
- 使い方（CLI、プログラマティック）
- 使用例
- トラブルシューティング

**いつ読む**: 初めてプロジェクトを使う時

#### 🤖 CLAUDE.md
**対象**: 開発者、Claude Code
**内容**:
- アーキテクチャ詳細
- コーディング規約
- 開発ガイドライン
- LLMプロバイダー統合
- 今後の拡張計画

**いつ読む**: コードを書く前、アーキテクチャを理解したい時

#### 📚 DOCS_GUIDE.md（このファイル）
**対象**: 全員
**内容**:
- ドキュメント全体の案内
- 目的別ガイド
- ドキュメント構造

**いつ読む**: どのドキュメントを読めばいいかわからない時

### VSCode関連（.vscode/）

#### 📇 INDEX.md
**対象**: VSCodeユーザー全般
**内容**:
- VSCodeドキュメントの索引
- 目的別ガイド
- 主要機能の一覧

**いつ読む**: VSCode関連ドキュメントを探す時

#### 📖 HOW_TO_USE.md ⭐ **最詳細**
**対象**: VSCode初心者〜中級者
**ページ数**: 835行
**内容**:
- 初期セットアップ（ステップバイステップ）
- プロジェクトを開く
- デバッグ実行（3つの方法）
- ビルドとタスク
- コード編集とスニペット
- Git操作
- トラブルシューティング

**いつ読む**: VSCodeで開発を始める時、操作方法を知りたい時

#### 📚 README.md
**対象**: VSCode中級者〜上級者
**内容**:
- 設定ファイルの説明
- 各ファイルの役割
- カスタマイズ方法

**いつ読む**: 設定を理解したい時、カスタマイズしたい時

### サンプル関連（examples/）

#### 💡 README.md
**対象**: エンドユーザー
**内容**:
- サンプル生成コマンド
- 6つの実用例
- 生成スクリプトの実行方法

**いつ読む**: 具体的な使用例を見たい時

## 🎓 学習パス

### パス1: ユーザーとして使う

```
1. README.md（概要・インストール）
   ↓
2. examples/README.md（サンプル実行）
   ↓
3. README.md（詳細な使い方）
```

**所要時間**: 15分

### パス2: VSCodeで開発する

```
1. .vscode/INDEX.md（全体像）
   ↓
2. .vscode/HOW_TO_USE.md#初期セットアップ
   ↓
3. .vscode/HOW_TO_USE.md#デバッグ実行
   ↓
4. .vscode/HOW_TO_USE.md#コード編集とスニペット
```

**所要時間**: 30分

### パス3: アーキテクチャを理解する

```
1. README.md（概要）
   ↓
2. CLAUDE.md#アーキテクチャ
   ↓
3. ソースコード（src/）
   ↓
4. CLAUDE.md#開発ガイド
```

**所要時間**: 60分

## 🔍 検索マトリックス

### トピック別ドキュメント

| トピック | ドキュメント |
|----------|-------------|
| **インストール** | README.md |
| **基本的な使い方** | README.md, examples/README.md |
| **VSCode初期設定** | .vscode/HOW_TO_USE.md#初期セットアップ |
| **デバッグ方法** | .vscode/HOW_TO_USE.md#デバッグ実行 |
| **スニペット** | .vscode/HOW_TO_USE.md#スニペット使用方法 |
| **アーキテクチャ** | CLAUDE.md#アーキテクチャ概要 |
| **コーディング規約** | CLAUDE.md#コーディング規約 |
| **Wall-Bounce統合** | CLAUDE.md#主要コンポーネント |
| **トラブルシューティング** | README.md, .vscode/HOW_TO_USE.md |
| **拡張方法** | CLAUDE.md#今後の拡張 |

### レベル別推奨

| レベル | 推奨ドキュメント |
|--------|------------------|
| **初心者** | README.md → examples/README.md → .vscode/HOW_TO_USE.md |
| **中級者** | CLAUDE.md → .vscode/README.md → ソースコード |
| **上級者** | CLAUDE.md → ソースコード → 設定ファイル |

## 📊 ドキュメント統計

| ドキュメント | 行数 | 推定読了時間 |
|--------------|------|--------------|
| README.md | 約300行 | 10分 |
| CLAUDE.md | 約300行 | 15分 |
| .vscode/HOW_TO_USE.md | 835行 | 30分 |
| .vscode/INDEX.md | 219行 | 10分 |
| .vscode/README.md | 196行 | 10分 |
| examples/README.md | 約150行 | 8分 |
| **合計** | **2000行+** | **83分** |

## 💡 Tips

### 効率的な読み方

1. **目的を明確に**: 「何を知りたいか」を決める
2. **索引を活用**: INDEX.mdから探す
3. **ステップバイステップ**: HOW_TO_USE.mdは順番に読む
4. **実際に試す**: 読みながら操作する
5. **ブックマーク**: よく見るページをブックマーク

### VSCodeでドキュメントを読む

```bash
# プロジェクトを開く
cd /ai/prj/scripter
code .

# Markdown Preview
Ctrl+Shift+V（プレビュー）
Ctrl+K V（サイドバイサイド）
```

### 検索のコツ

```bash
# 全ドキュメントからキーワード検索
grep -r "デバッグ" *.md .vscode/*.md

# 特定のドキュメントから検索
grep -n "ブレークポイント" .vscode/HOW_TO_USE.md
```

## 🆘 困ったときは

### ドキュメントが見つからない

1. この**DOCS_GUIDE.md**の検索マトリックスを確認
2. **.vscode/INDEX.md**でVSCode関連を検索
3. プロジェクトルートの**README.md**を確認

### やりたいことの方法がわからない

1. **トピック別ドキュメント**（上記）で該当ドキュメントを探す
2. **.vscode/HOW_TO_USE.md**のトラブルシューティングを確認
3. コマンドパレット（`Ctrl+Shift+P`）で検索

### ドキュメントが古い・間違っている

GitHub Issuesで報告してください。

## 🚀 次のステップ

### ユーザーとして

```bash
# 1. インストール
npm install && npm run build

# 2. サンプル実行
npm run dev

# 3. 実際のスクリプト生成
./dist/cli.js gen -l bash -d "your description"
```

### 開発者として

```bash
# 1. VSCodeで開く
code .

# 2. 拡張機能インストール

# 3. デバッグ実行（F5）

# 4. コードを読む・書く
```

---

**ドキュメントを読んで、Scripterを使いこなしましょう！** 🎯
