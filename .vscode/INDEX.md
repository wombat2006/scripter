# VSCode ドキュメント索引

Scripterプロジェクトの全VSCode関連ドキュメントへの案内です。

## 📚 ドキュメント一覧

### 🌟 初めての方へ

1. **[HOW_TO_USE.md](./HOW_TO_USE.md)** ⭐ **推奨**
   - VSCodeでScripterを開発する完全ガイド
   - 初期セットアップからデバッグ実行まで
   - ステップバイステップで詳しく解説
   - **対象**: VSCode初心者〜中級者

### 📖 リファレンス

2. **[README.md](./README.md)**
   - 設定ファイルの概要と説明
   - 各ファイルの役割と構成
   - ショートカット一覧
   - **対象**: 設定を理解したい開発者

## 🎯 目的別ガイド

### VSCodeを初めて使う場合

**読む順番**:
1. [HOW_TO_USE.md](./HOW_TO_USE.md) - 初期セットアップ
2. [HOW_TO_USE.md#デバッグ実行](./HOW_TO_USE.md#デバッグ実行) - デバッグ方法
3. [HOW_TO_USE.md#コード編集とスニペット](./HOW_TO_USE.md#コード編集とスニペット) - コーディング

### すぐに開発を始めたい場合

**クイックスタート**:
```bash
cd /ai/prj/scripter
code .
```

1. 推奨拡張機能をインストール（通知が表示される）
2. `F5` キーを押す
3. `🚀 Run CLI (Interactive)` を選択
4. 開発開始！

**詳細**: [HOW_TO_USE.md#プロジェクトを開く](./HOW_TO_USE.md#プロジェクトを開く)

### 設定をカスタマイズしたい場合

**設定ファイルの場所**:
- `settings.json` - エディタ設定
- `launch.json` - デバッグ設定
- `tasks.json` - タスク設定
- `extensions.json` - 推奨拡張機能
- `snippets.code-snippets` - スニペット

**詳細**: [README.md#ファイル構成](./README.md#ファイル構成)

### トラブルシューティング

**よくある問題**:
- TypeScriptエラーが表示される
- ESLintが動作しない
- デバッガーが起動しない
- 認証エラーが発生する
- タスクが見つからない

**解決方法**: [HOW_TO_USE.md#トラブルシューティング](./HOW_TO_USE.md#トラブルシューティング)

## 📝 設定ファイル一覧

| ファイル | 説明 | 編集推奨度 |
|----------|------|-----------|
| `settings.json` | エディタ設定 | ⭐⭐⭐ |
| `launch.json` | デバッグ設定 | ⭐⭐ |
| `tasks.json` | ビルド・テストタスク | ⭐⭐ |
| `extensions.json` | 推奨拡張機能 | ⭐ |
| `snippets.code-snippets` | カスタムスニペット | ⭐⭐⭐ |

**編集推奨度**:
- ⭐⭐⭐: 積極的にカスタマイズ推奨
- ⭐⭐: 必要に応じて編集
- ⭐: デフォルトのまま使用推奨

## 🚀 主要機能

### デバッグ設定（7種類）

| 設定名 | 用途 | 使用頻度 |
|--------|------|----------|
| 🚀 Run CLI (Interactive) | 対話型実行 | ⭐⭐⭐ |
| 🐛 Debug CLI (Interactive) | デバッグ実行 | ⭐⭐⭐ |
| 🔨 Generate Bash Script | Bash生成テスト | ⭐⭐ |
| 🐍 Generate Python Script | Python生成テスト | ⭐⭐ |
| 🏥 Health Check | API疎通確認 | ⭐⭐ |
| 🧪 Run Tests | テスト実行 | ⭐⭐ |
| 🔧 Debug Single File | ファイル個別実行 | ⭐ |

**使い方**: [HOW_TO_USE.md#デバッグ実行](./HOW_TO_USE.md#デバッグ実行)

### タスク（11種類）

| タスク | ショートカット | 使用頻度 |
|--------|----------------|----------|
| 🔨 Build | `Ctrl+Shift+B` | ⭐⭐⭐ |
| 🔄 Build Watch | - | ⭐⭐ |
| 🚀 Run Dev | - | ⭐⭐⭐ |
| 🧪 Run Tests | - | ⭐⭐ |
| 🔍 Lint | - | ⭐⭐ |
| 🧹 Clean | - | ⭐ |
| 📦 Install Dependencies | - | ⭐ |
| 🏥 Health Check | - | ⭐⭐ |
| 🎯 Generate Bash Example | - | ⭐ |
| 🐍 Generate Python Example | - | ⭐ |
| 🔧 Full Rebuild | - | ⭐ |

**使い方**: [HOW_TO_USE.md#ビルドとタスク](./HOW_TO_USE.md#ビルドとタスク)

### スニペット（7種類）

| プレフィックス | 展開内容 | 使用頻度 |
|----------------|----------|----------|
| `gen-script` | Wall-Bounce生成コード | ⭐⭐⭐ |
| `tsfunc` | TypeScript関数 + JSDoc | ⭐⭐⭐ |
| `wb-request` | Wall-Bounce APIリクエスト | ⭐⭐ |
| `script-req` | ScriptRequirements | ⭐⭐ |
| `trycatch` | Try-catchブロック | ⭐⭐⭐ |
| `cmd-command` | Commander.jsコマンド | ⭐⭐ |
| `inquirer` | Inquirer.jsプロンプト | ⭐⭐ |

**使い方**: [HOW_TO_USE.md#スニペット使用方法](./HOW_TO_USE.md#スニペット使用方法)

## 🔑 ショートカット早見表

### 最重要

| 動作 | ショートカット |
|------|----------------|
| デバッグ開始 | `F5` |
| ビルド | `Ctrl+Shift+B` |
| コマンドパレット | `Ctrl+Shift+P` |

### 移動・検索

| 動作 | ショートカット |
|------|----------------|
| ファイル検索 | `Ctrl+P` |
| 全体検索 | `Ctrl+Shift+F` |
| 定義にジャンプ | `F12` |
| 前に戻る | `Alt+←` |

### 編集

| 動作 | ショートカット |
|------|----------------|
| フォーマット | `Alt+Shift+F` |
| コメントトグル | `Ctrl+/` |
| 複数選択 | `Ctrl+D` |
| 行の移動 | `Alt+↑/↓` |

### ビュー

| 動作 | ショートカット |
|------|----------------|
| ターミナル | ``Ctrl+` `` |
| Source Control | `Ctrl+Shift+G` |
| エクスプローラー | `Ctrl+Shift+E` |
| 検索 | `Ctrl+Shift+F` |

## 🎓 学習リソース

### VSCode公式ドキュメント

- [TypeScript in VSCode](https://code.visualstudio.com/docs/languages/typescript)
- [Debugging in VSCode](https://code.visualstudio.com/docs/editor/debugging)
- [Tasks in VSCode](https://code.visualstudio.com/docs/editor/tasks)
- [Node.js Debugging](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)

### Scripter固有

- [プロジェクトREADME](../README.md) - Scripter全体のドキュメント
- [CLAUDE.md](../CLAUDE.md) - Claude Code向け開発ガイド

## 💡 Tips & Tricks

### 生産性向上

1. **マルチカーソル**: `Ctrl+D` で同じ単語を複数選択
2. **コマンドパレット**: `Ctrl+Shift+P` で何でもできる
3. **Zen Mode**: `Ctrl+K Z` で集中モード
4. **スプリットエディタ**: `Ctrl+\` で画面分割

### デバッグ

1. **条件付きブレークポイント**: ブレークポイントを右クリック → Edit Breakpoint
2. **ログポイント**: 変数の値をコンソールに出力（ブレークしない）
3. **Watch式**: 変数の値を監視

### Git

1. **差分表示**: `Ctrl+Shift+G` → ファイルをクリック
2. **ブランチ切り替え**: 左下のブランチ名をクリック
3. **コミット**: `Ctrl+Enter` で素早くコミット

## 🆘 ヘルプ

### 困ったときは

1. **[HOW_TO_USE.md#トラブルシューティング](./HOW_TO_USE.md#トラブルシューティング)** を確認
2. **コマンドパレット** (`Ctrl+Shift+P`) で関連コマンドを検索
3. **開発者ツール** (`Help` → `Toggle Developer Tools`) でエラーを確認
4. **VSCode再起動** (`Ctrl+Shift+P` → `Developer: Reload Window`)

### 質問・フィードバック

プロジェクトの [GitHub Issues](https://github.com/your-repo/scripter/issues) で質問してください。

---

**Happy Coding with VSCode! 🎯**
