# VSCode 完全ガイド - Scripter開発

このドキュメントでは、VSCodeでScripterプロジェクトを開発する方法をステップバイステップで解説します。

## 📋 目次

1. [初期セットアップ](#初期セットアップ)
2. [プロジェクトを開く](#プロジェクトを開く)
3. [デバッグ実行](#デバッグ実行)
4. [ビルドとタスク](#ビルドとタスク)
5. [コード編集とスニペット](#コード編集とスニペット)
6. [Git操作](#git操作)
7. [トラブルシューティング](#トラブルシューティング)

---

## 初期セットアップ

### ステップ 1: VSCodeのインストール確認

```bash
# VSCodeがインストールされているか確認
code --version
```

**出力例**:
```
1.85.0
x64
```

インストールされていない場合は、[公式サイト](https://code.visualstudio.com/)からダウンロード。

### ステップ 2: プロジェクトの依存関係をインストール

```bash
cd /ai/prj/scripter
npm install
```

**期待される出力**:
```
added 437 packages, and audited 438 packages in 24s
```

### ステップ 3: 初回ビルド

```bash
npm run build
```

**期待される出力**:
```
> scripter@1.0.0 build
> tsc
```

`dist/`ディレクトリが生成されることを確認：
```bash
ls -la dist/
```

---

## プロジェクトを開く

### ステップ 1: VSCodeでプロジェクトを開く

```bash
cd /ai/prj/scripter
code .
```

または、VSCodeを起動してから:
1. `File` → `Open Folder...`
2. `/ai/prj/scripter` を選択
3. `Open` をクリック

### ステップ 2: 推奨拡張機能のインストール

VSCodeが起動すると、右下に通知が表示されます：

```
┌─────────────────────────────────────────┐
│ This workspace has extension            │
│ recommendations.                        │
│                                         │
│  [Install All]  [Show Recommendations]  │
└─────────────────────────────────────────┘
```

**操作**:
1. `Install All` をクリック
2. 拡張機能のインストールが開始される（20個程度）
3. 完了を待つ（1-2分）

**インストールされる主な拡張機能**:
- ESLint: コード品質チェック
- Prettier: コードフォーマット
- GitLens: Git機能拡張
- ShellCheck: シェルスクリプト検証
- Python: Python開発サポート

### ステップ 3: TypeScriptバージョンの選択

1. 任意の`.ts`ファイルを開く（例: `src/cli.ts`）
2. 右下のステータスバーに `TypeScript` と表示されているのを確認
3. バージョン番号をクリック（例: `TypeScript 5.3.0`）
4. コマンドパレットが開く
5. `Use Workspace Version` を選択

**確認**:
ステータスバーに「TypeScript 5.3.0 (workspace)」と表示される

---

## デバッグ実行

### 方法1: F5キーで起動（最速）

**ステップ 1**: `F5` キーを押す

**ステップ 2**: デバッグ設定を選択

```
┌─────────────────────────────────────────┐
│ Select debugger                         │
├─────────────────────────────────────────┤
│ > 🚀 Run CLI (Interactive)             │
│   🐛 Debug CLI (Interactive)           │
│   🔨 Generate Bash Script (Example)     │
│   🐍 Generate Python Script (Example)   │
│   🏥 Health Check                       │
│   🧪 Run Tests                          │
│   🔧 Debug Single File                  │
└─────────────────────────────────────────┘
```

**ステップ 3**: 実行したい設定を選択（例: `🚀 Run CLI (Interactive)`）

**ステップ 4**: ターミナルが開き、対話型プロンプトが表示される

```
🎯 Scripter - AI-Powered Script Generator

? Select script language: (Use arrow keys)
❯ 🐚 Bash
  🐍 Python
  📜 JavaScript
  📘 TypeScript
```

**ステップ 5**: 矢印キーで言語を選択 → `Enter`

**ステップ 6**: 質問に答えていく

```
? Describe what the script should do: システムのCPU使用率を監視する
? Select complexity level: (Use arrow keys)
❯ Simple (basic logic)
  Moderate (some features)
  Complex (advanced features)
```

**ステップ 7**: 生成完了！

```
✅ Script generated successfully!

═══════════════════════════════════════════════════════
📝 Generated Script
═══════════════════════════════════════════════════════

#!/bin/bash
set -euo pipefail

# System CPU monitoring script
...
```

### 方法2: サイドバーから起動

**ステップ 1**: 左サイドバーの「Run and Debug」アイコンをクリック

```
┌─────────────────────┐
│ EXPLORER            │
│ SEARCH              │
│ SOURCE CONTROL      │
│ ▶ RUN AND DEBUG ← ココ
│ EXTENSIONS          │
└─────────────────────┘
```

**ステップ 2**: 上部のドロップダウンから設定を選択

**ステップ 3**: 緑色の「▶ Start Debugging」ボタンをクリック

### 方法3: ブレークポイントを設定してデバッグ

**ステップ 1**: `src/generators/script-generator.ts` を開く

**ステップ 2**: 行番号の左側をクリックしてブレークポイントを設定

```typescript
  async generate(requirements: ScriptRequirements): Promise<WallBounceResponse> {
    // Build comprehensive prompt for Wall-Bounce
    const prompt = this.buildPrompt(requirements);  ← ここをクリック（赤丸が表示される）
```

**ステップ 3**: `F5` → `🐛 Debug CLI (Interactive)` を選択

**ステップ 4**: プログラムがブレークポイントで停止

**ステップ 5**: デバッグツールバーを使用

```
┌────────────────────────────────────────────┐
│ ▶ Continue | ⤵ Step Over | ⤴ Step Into   │
└────────────────────────────────────────────┘
```

| ボタン | ショートカット | 動作 |
|--------|----------------|------|
| ▶ Continue | F5 | 次のブレークポイントまで実行 |
| ⤵ Step Over | F10 | 次の行へ（関数に入らない） |
| ⤴ Step Into | F11 | 関数の中に入る |
| ⤴ Step Out | Shift+F11 | 関数から出る |
| ↻ Restart | Ctrl+Shift+F5 | デバッグを再起動 |
| ■ Stop | Shift+F5 | デバッグ停止 |

**ステップ 6**: 変数の値を確認

左サイドバーの「VARIABLES」セクションで現在の変数の値を確認できます：

```
▼ Local
  ▼ requirements: ScriptRequirements
      description: "システムのCPU使用率を監視する"
      language: "bash"
      complexity: "moderate"
  ▼ this: ScriptGenerator
      options: GenerationOptions {...}
      client: WallBounceClient {...}
```

**ステップ 7**: デバッグコンソールで式を評価

下部の「DEBUG CONSOLE」タブで式を入力：

```javascript
> requirements.language
"bash"
> requirements.description.length
28
> this.options.verbose
true
```

---

## ビルドとタスク

### 方法1: デフォルトビルド（最速）

**ステップ 1**: `Ctrl+Shift+B` を押す

**ステップ 2**: ビルドが自動実行される

```
> Executing task: npm run build <

> scripter@1.0.0 build
> tsc

Terminal will be reused by tasks, press any key to close it.
```

### 方法2: タスク一覧から選択

**ステップ 1**: `Ctrl+Shift+P` でコマンドパレットを開く

**ステップ 2**: `Tasks: Run Task` と入力 → `Enter`

**ステップ 3**: タスクを選択

```
┌─────────────────────────────────────────┐
│ Select the task to run                  │
├─────────────────────────────────────────┤
│ > 🔨 Build                              │
│   🔄 Build Watch                        │
│   🚀 Run Dev                            │
│   🧪 Run Tests                          │
│   🔍 Lint                               │
│   🧹 Clean                              │
│   📦 Install Dependencies               │
│   🏥 Health Check                       │
│   🎯 Generate Bash Example              │
│   🐍 Generate Python Example            │
│   🔧 Full Rebuild                       │
└─────────────────────────────────────────┘
```

### タスク詳細

#### 🔨 Build
**用途**: TypeScriptをJavaScriptにコンパイル

```bash
# 手動実行
npm run build
```

**成果物**: `dist/` ディレクトリ

**確認方法**:
```bash
ls -la dist/
```

#### 🔄 Build Watch
**用途**: ファイル変更時に自動ビルド

**ステップ 1**: タスクを実行（`Ctrl+Shift+P` → `Tasks: Run Task` → `🔄 Build Watch`）

**ステップ 2**: ターミナルに以下が表示される

```
[XX:XX:XX] Starting compilation in watch mode...
[XX:XX:XX] Found 0 errors. Watching for file changes.
```

**ステップ 3**: `src/cli.ts` を編集して保存

**ステップ 4**: 自動的に再ビルドされる

```
[XX:XX:XX] File change detected. Starting incremental compilation...
[XX:XX:XX] Found 0 errors. Watching for file changes.
```

**停止方法**: ターミナルで `Ctrl+C`

#### 🏥 Health Check
**用途**: Wall-Bounce API疎通確認

**ステップ 1**: タスクを実行

**ステップ 2**: 結果を確認

```
✔ Wall-Bounce API is healthy
```

または

```
✖ Wall-Bounce API is unavailable
```

#### 🎯 Generate Bash Example
**用途**: Bashスクリプトの生成テスト

**必要な環境変数**:
```bash
export SCRIPTER_API_USERNAME=your_username
export SCRIPTER_API_PASSWORD=your_password
```

**ステップ 1**: タスクを実行

**ステップ 2**: Wall-Bounce APIが呼び出され、スクリプトが生成される

**ステップ 3**: `examples/monitor.sh` に保存される

**確認**:
```bash
cat examples/monitor.sh
```

#### 🔧 Full Rebuild
**用途**: 完全なクリーンビルド

**実行内容**:
1. `dist/` と `node_modules/` を削除
2. `npm install` を実行
3. `npm run build` を実行

**実行時間**: 約1-2分

---

## コード編集とスニペット

### スニペット使用方法

#### 例1: Wall-Bounce生成コードの挿入

**ステップ 1**: 新規ファイル作成または既存ファイルを開く

```bash
# 新規ファイル作成
touch src/test-generator.ts
```

**ステップ 2**: VSCodeでファイルを開く

**ステップ 3**: `gen-script` と入力

```typescript
gen-script
```

**ステップ 4**: `Tab` キーを押す

**ステップ 5**: スニペットが展開される

```typescript
import { ScriptGenerator } from './src/index';

const generator = new ScriptGenerator({
  verbose: true,
  apiEndpoint: 'https://techsapo.com/api/v1/wall-bounce',
  auth: {
    username: '█',  ← カーソルがここに移動
    password: 'password',
  },
});

const result = await generator.generate({
  language: 'bash',
  description: 'description',
  complexity: 'moderate',
});

console.log(result.script);
```

**ステップ 6**: `Tab` キーで次のプレースホルダーに移動

```typescript
username: 'admin',  ← 入力
password: '█',      ← Tabで移動、カーソルがここに
```

**ステップ 7**: すべてのプレースホルダーを埋める

#### 例2: TypeScript関数の挿入

**ステップ 1**: `tsfunc` と入力 → `Tab`

**ステップ 2**: 関数の説明を入力 → `Tab`

**ステップ 3**: パラメータ型を入力 → `Tab`

**ステップ 4**: パラメータ名を入力 → `Tab`

...続けてすべてのプレースホルダーを埋める

#### 例3: Try-Catchブロック

**ステップ 1**: `trycatch` と入力 → `Tab`

```typescript
try {
  █  ← カーソル位置
} catch (error) {
  console.error('Error message:', error instanceof Error ? error.message : error);
  throw error;
}
```

### 利用可能なスニペット一覧

| プレフィックス | 説明 | 使用場面 |
|----------------|------|----------|
| `gen-script` | Wall-Bounce生成コード | 新規実装時 |
| `tsfunc` | TypeScript関数 + JSDoc | 関数作成時 |
| `wb-request` | Wall-Bounce APIリクエスト | API呼び出し時 |
| `script-req` | ScriptRequirements | 要件定義時 |
| `trycatch` | Try-catchブロック | エラーハンドリング |
| `cmd-command` | Commander.jsコマンド | CLI拡張時 |
| `inquirer` | Inquirer.jsプロンプト | 対話型UI追加時 |

### 自動フォーマット

#### 保存時の自動フォーマット

**設定済み**: ファイル保存時に自動的にPrettier + ESLintが実行されます。

**動作確認**:

**ステップ 1**: `src/cli.ts` を開く

**ステップ 2**: インデントを崩す

```typescript
program
.command('generate')  ← インデントを削除
.alias('gen')
```

**ステップ 3**: `Ctrl+S` で保存

**ステップ 4**: 自動的に修正される

```typescript
program
  .command('generate')  ← 正しいインデントに自動修正
  .alias('gen')
```

#### 手動フォーマット

**ショートカット**: `Alt+Shift+F`

または

**右クリック** → `Format Document`

### IntelliSense（コード補完）

#### 型情報の表示

**方法1: ホバー**

**ステップ 1**: 変数や関数にマウスカーソルを合わせる

```typescript
const generator = new ScriptGenerator({...});
      ^^^^^^^^^ ← ここにホバー
```

**ステップ 2**: ポップアップで型情報が表示される

```typescript
const generator: ScriptGenerator
```

**方法2: 定義にジャンプ**

**ステップ 1**: 変数や関数を右クリック

**ステップ 2**: `Go to Definition` を選択

または `F12` キー

**ステップ 3**: 定義元のファイルが開く

#### 自動インポート

**ステップ 1**: 未インポートの型を使用

```typescript
const requirements: ScriptRequirements = {...};
                    ^^^^^^^^^^^^^^^^^^ ← 赤い波線が表示される
```

**ステップ 2**: 黄色い電球アイコンをクリック

または `Ctrl+.` を押す

**ステップ 3**: `Add import from "./types"` を選択

**ステップ 4**: 自動的にインポートが追加される

```typescript
import { ScriptRequirements } from './types';  ← 自動追加

const requirements: ScriptRequirements = {...};
```

---

## Git操作

### GitLensを使用したGit操作

**GitLensがインストールされている前提**（推奨拡張機能に含まれる）

#### ファイルの変更履歴を確認

**ステップ 1**: ファイルを開く（例: `src/cli.ts`）

**ステップ 2**: 左サイドバーの「Source Control」アイコンをクリック

**ステップ 3**: ファイルの変更内容が表示される

```
CHANGES
  M src/cli.ts        ← Modified
  A src/new-file.ts   ← Added
  D src/old-file.ts   ← Deleted
```

**ステップ 4**: ファイルをクリックすると差分が表示される

#### コミット作成

**ステップ 1**: Source Controlビューを開く（`Ctrl+Shift+G`）

**ステップ 2**: 変更をステージング

```
CHANGES
  M src/cli.ts  ← この行の「+」アイコンをクリック
```

または、すべてをステージング（フォルダの「+」アイコン）

**ステップ 3**: コミットメッセージを入力

```
┌───────────────────────────────────────┐
│ Message (Ctrl+Enter to commit)        │
│                                       │
│ feat: Add health check command        │
│                                       │
│ - Implement API health check          │
│ - Add timeout handling                │
└───────────────────────────────────────┘
```

**ステップ 4**: `Ctrl+Enter` でコミット

または上部の「✓」アイコンをクリック

#### ブランチ操作

**新規ブランチ作成**:

**ステップ 1**: 左下のブランチ名をクリック（例: `main`）

**ステップ 2**: `Create new branch...` を選択

**ステップ 3**: ブランチ名を入力（例: `feature/add-rust-support`）

**ステップ 4**: `Enter` キー

**ブランチ切り替え**:

**ステップ 1**: 左下のブランチ名をクリック

**ステップ 2**: 切り替えたいブランチを選択

---

## トラブルシューティング

### 問題1: TypeScriptエラーが表示される

```
Cannot find module './types' or its corresponding type declarations.
```

**解決方法**:

**ステップ 1**: ワークスペースのTypeScriptを使用しているか確認

```bash
# ステータスバーの右下を確認
TypeScript 5.3.0 (workspace) ← これが表示されているか？
```

**ステップ 2**: 表示されていない場合

1. `Ctrl+Shift+P`
2. `TypeScript: Select TypeScript Version`
3. `Use Workspace Version`

**ステップ 3**: VSCodeを再起動

`Ctrl+Shift+P` → `Developer: Reload Window`

### 問題2: ESLintが動作しない

**症状**: 保存してもフォーマットされない

**解決方法**:

**ステップ 1**: ESLintサーバーを再起動

```
Ctrl+Shift+P → ESLint: Restart ESLint Server
```

**ステップ 2**: それでも動作しない場合、依存関係を再インストール

```bash
cd /ai/prj/scripter
rm -rf node_modules package-lock.json
npm install
npm run build
```

**ステップ 3**: VSCodeを再起動

### 問題3: デバッガーが起動しない

**症状**: F5を押してもデバッガーが起動しない

**解決方法**:

**ステップ 1**: `ts-node`がインストールされているか確認

```bash
npm list ts-node
```

**出力例**:
```
scripter@1.0.0 /ai/prj/scripter
└── ts-node@10.9.2
```

**ステップ 2**: インストールされていない場合

```bash
npm install --save-dev ts-node
```

**ステップ 3**: ビルドディレクトリが存在するか確認

```bash
ls -la dist/
```

存在しない場合:
```bash
npm run build
```

### 問題4: 認証エラーが発生する

**症状**:
```
✖ Wall-Bounce API error: 401 Unauthorized
```

**解決方法**:

**ステップ 1**: 環境変数を設定

```bash
export SCRIPTER_API_USERNAME=your_username
export SCRIPTER_API_PASSWORD=your_password
```

**ステップ 2**: VSCodeを環境変数付きで再起動

```bash
# ターミナルから起動
cd /ai/prj/scripter
code .
```

**ステップ 3**: または、`.env`ファイルを作成

```bash
cp .env.example .env
```

`.env`を編集:
```bash
SCRIPTER_API_USERNAME=your_username
SCRIPTER_API_PASSWORD=your_password
```

### 問題5: タスクが見つからない

**症状**: `Ctrl+Shift+B`を押してもタスクが表示されない

**解決方法**:

**ステップ 1**: `.vscode/tasks.json`が存在するか確認

```bash
ls -la .vscode/tasks.json
```

**ステップ 2**: 存在しない場合、プロジェクトルートにいるか確認

```bash
pwd
```

出力が `/ai/prj/scripter` であることを確認

**ステップ 3**: VSCodeでフォルダを開き直す

`File` → `Open Folder...` → `/ai/prj/scripter`

---

## 🎯 クイックリファレンス

### 主要ショートカット

| 動作 | Windows/Linux | Mac |
|------|---------------|-----|
| デバッグ開始 | `F5` | `F5` |
| ビルド | `Ctrl+Shift+B` | `Cmd+Shift+B` |
| コマンドパレット | `Ctrl+Shift+P` | `Cmd+Shift+P` |
| ファイル検索 | `Ctrl+P` | `Cmd+P` |
| 全体検索 | `Ctrl+Shift+F` | `Cmd+Shift+F` |
| ターミナル | ``Ctrl+` `` | ``Cmd+` `` |
| Source Control | `Ctrl+Shift+G` | `Cmd+Shift+G` |
| 定義にジャンプ | `F12` | `F12` |
| フォーマット | `Alt+Shift+F` | `Opt+Shift+F` |

### よく使うコマンド

```bash
# ビルド
npm run build

# 開発モード
npm run dev

# ヘルスチェック
./dist/cli.js health

# スクリプト生成（インタラクティブ）
./dist/cli.js generate

# スクリプト生成（コマンドライン）
./dist/cli.js gen -l bash -d "monitoring script" -o test.sh -x
```

---

**これでVSCodeでScripterプロジェクトを快適に開発できます！** 🎉

質問があれば、[GitHub Issues](https://github.com/your-repo/scripter/issues)で質問してください。
