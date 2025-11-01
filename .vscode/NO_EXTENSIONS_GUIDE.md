# 🚫 拡張機能なしでの開発ガイド

社用PCなど、VSCode拡張機能をインストールできない環境での開発方法を説明します。

## 📋 目次

1. [セットアップ](#セットアップ)
2. [コード品質チェック](#コード品質チェック)
3. [開発ワークフロー](#開発ワークフロー)
4. [代替機能](#代替機能)
5. [Tips](#tips)

---

## セットアップ

### ステップ 1: 設定ファイルの切り替え

拡張機能不要版の設定ファイルを使用します。

```bash
cd /ai/prj/scripter

# 現在の設定をバックアップ
cp .vscode/settings.json .vscode/settings.backup.json
cp .vscode/tasks.json .vscode/tasks.backup.json

# 拡張機能不要版に切り替え
cp .vscode/settings.minimal.json .vscode/settings.json
cp .vscode/tasks.minimal.json .vscode/tasks.json
```

### ステップ 2: 依存関係のインストール

```bash
# Prettier（フォーマッター）を追加インストール
npm install
```

### ステップ 3: VSCodeを再起動

```
Ctrl+Shift+P → Developer: Reload Window
```

---

## コード品質チェック

拡張機能の代わりに、npmスクリプトを使用します。

### Lint（コード品質チェック）

```bash
# Lintチェックのみ
npm run lint

# 自動修正
npm run lint:fix
```

**出力例**:
```
✔ No problems found!
```

または

```
/ai/prj/scripter/src/cli.ts
  23:7  warning  'result' is assigned a value but never used  @typescript-eslint/no-unused-vars

✖ 1 problem (0 errors, 1 warning)
```

### Format（コード整形）

```bash
# フォーマットチェックのみ
npm run format:check

# 自動整形
npm run format
```

**出力例**:
```
Checking formatting...
All matched files use Prettier code style!
```

### Type Check（型チェック）

```bash
npm run type-check
```

**出力例**:
```
> scripter@1.0.0 type-check
> tsc --noEmit
```

### 一括検証

```bash
# すべてのチェックを実行
npm run validate
```

**内容**:
1. Format check
2. Lint
3. Type check

---

## 開発ワークフロー

### 基本的なワークフロー

#### ステップ 1: コードを書く

VSCodeの標準機能のみ使用：
- TypeScript IntelliSense（ビルトイン）
- 型情報の表示（ホバー）
- 定義へのジャンプ（F12）

#### ステップ 2: 保存前にフォーマット（手動）

```bash
npm run format
```

#### ステップ 3: Lintチェック

```bash
npm run lint
```

問題があれば修正：
```bash
npm run lint:fix
```

#### ステップ 4: ビルド

```bash
npm run build
```

#### ステップ 5: 動作確認

```bash
npm run dev
```

### タスクを使ったワークフロー

VSCodeのタスク機能を活用（拡張機能不要）：

#### ステップ 1: タスクパレットを開く

```
Ctrl+Shift+P → Tasks: Run Task
```

#### ステップ 2: タスクを選択

```
┌─────────────────────────────────────────┐
│ Select the task to run                  │
├─────────────────────────────────────────┤
│ > 🔨 Build                              │
│   🔄 Build Watch                        │
│   🚀 Run Dev                            │
│   🔍 Lint                               │
│   🔧 Lint Fix                           │
│   ✨ Format                             │
│   ✅ Validate All                       │
│   🧹 Clean                              │
│   📦 Install Dependencies               │
│   🔧 Full Rebuild                       │
└─────────────────────────────────────────┘
```

### 推奨ワークフロー

```
コード編集
  ↓
✨ Format（npm run format）
  ↓
🔍 Lint（npm run lint）
  ↓
🔨 Build（npm run build）
  ↓
🚀 Run Dev（npm run dev）
  ↓
コミット前: ✅ Validate All（npm run validate）
```

---

## 代替機能

拡張機能なしで実現する方法：

### 1. 自動フォーマット（Prettierの代替）

**拡張機能版**: 保存時に自動フォーマット

**代替方法**: タスクまたはnpmスクリプトで手動実行

```bash
# 単一ファイル
npx prettier --write src/cli.ts

# 全ファイル
npm run format
```

**VSCodeタスクで実行**:
```
Ctrl+Shift+P → Tasks: Run Task → ✨ Format
```

### 2. Lint（ESLintの代替）

**拡張機能版**: リアルタイムでエラー表示

**代替方法**: タスクまたはnpmスクリプトで実行

```bash
npm run lint
```

**VSCodeタスクで実行**:
```
Ctrl+Shift+P → Tasks: Run Task → 🔍 Lint
```

**自動修正**:
```bash
npm run lint:fix
```

### 3. Git操作（GitLensの代替）

**拡張機能版**: 高度なGit可視化

**代替方法**: VSCodeビルトインGit機能 + ターミナル

**VSCode Git**:
- `Ctrl+Shift+G`: Source Controlビュー
- ファイル差分表示
- コミット作成
- ブランチ切り替え

**ターミナルコマンド**:
```bash
# ステータス確認
git status

# 差分確認
git diff

# コミット履歴
git log --oneline --graph

# ブランチ一覧
git branch -a
```

### 4. シェルスクリプト検証（ShellCheckの代替）

**拡張機能版**: リアルタイムでシェルスクリプトをチェック

**代替方法**: shellcheck CLIツール（別途インストール）

```bash
# インストール（Ubuntu/Debian）
sudo apt install shellcheck

# インストール（macOS）
brew install shellcheck

# 使用
shellcheck examples/monitor.sh
```

### 5. Python検証（Pylanceの代替）

**拡張機能版**: Python言語サポート

**代替方法**: Python標準ツール

```bash
# 構文チェック
python3 -m py_compile examples/script.py

# スタイルチェック（pylint）
pip install pylint
pylint examples/script.py

# 型チェック（mypy）
pip install mypy
mypy examples/script.py
```

---

## Tips

### Tip 1: タスクにキーボードショートカットを割り当てる

**ステップ 1**: キーボードショートカット設定を開く

```
Ctrl+Shift+P → Preferences: Open Keyboard Shortcuts (JSON)
```

**ステップ 2**: 以下を追加

```json
[
  {
    "key": "ctrl+shift+f",
    "command": "workbench.action.tasks.runTask",
    "args": "✨ Format"
  },
  {
    "key": "ctrl+shift+l",
    "command": "workbench.action.tasks.runTask",
    "args": "🔍 Lint"
  }
]
```

### Tip 2: コミット前の自動検証

**方法1: package.jsonスクリプト**

コミット前に実行：
```bash
npm run validate
```

**方法2: Git Hooks（Husky）**

（別途Huskyをインストールする必要あり）

### Tip 3: ビルドウォッチモードを活用

ファイル変更時に自動ビルド：

```bash
# ターミナルで実行
npm run build -- --watch
```

または

```
Ctrl+Shift+P → Tasks: Run Task → 🔄 Build Watch
```

### Tip 4: 問題パネルを活用

**ビルドエラーの確認**:

```
Ctrl+Shift+M → Problems パネルを開く
```

TypeScriptのエラーがリアルタイムで表示されます。

### Tip 5: マルチカーソル編集

拡張機能不要で効率アップ：

```
Ctrl+D: 次の同じ単語を選択
Ctrl+Shift+L: すべての同じ単語を選択
Alt+Click: 複数カーソル配置
```

---

## ワークフローの最適化

### パターンA: 素早く確認したい場合

```bash
# ビルドだけ確認
npm run build

# 実行
npm run dev
```

### パターンB: コミット前の完全チェック

```bash
# すべての検証
npm run validate

# 問題なければコミット
git add .
git commit -m "feat: add new feature"
```

### パターンC: 継続的な開発

**ターミナル1**:
```bash
# ビルドウォッチモード
npm run build -- --watch
```

**ターミナル2**:
```bash
# 定期的にLint実行
npm run lint
```

**ターミナル3**:
```bash
# テスト実行
npm run dev
```

---

## チェックリスト

拡張機能なしでの開発環境が整っているか確認：

### セットアップ
- [ ] `.vscode/settings.minimal.json`を使用している
- [ ] `.vscode/tasks.minimal.json`を使用している
- [ ] `npm install`が完了している
- [ ] `npm run build`が成功する

### コード品質ツール
- [ ] `npm run lint`が実行できる
- [ ] `npm run format`が実行できる
- [ ] `npm run type-check`が実行できる
- [ ] `npm run validate`が実行できる

### VSCode基本機能
- [ ] TypeScript IntelliSenseが動作する（ホバーで型情報表示）
- [ ] 定義へのジャンプ（F12）が動作する
- [ ] Problems パネルでエラーが表示される
- [ ] タスクが実行できる（Ctrl+Shift+B）

### Git操作
- [ ] Source Controlビュー（Ctrl+Shift+G）が使える
- [ ] ファイル差分が表示される
- [ ] コミットが作成できる

---

## まとめ

### できること

✅ TypeScript開発（IntelliSense、型チェック）
✅ コードフォーマット（npm run format）
✅ Lintチェック（npm run lint）
✅ デバッグ実行（F5キー）
✅ Git操作（ビルトイン機能）
✅ タスク実行（Ctrl+Shift+B）

### できないこと（代替方法あり）

❌ 保存時の自動フォーマット → 手動で`npm run format`
❌ リアルタイムLintエラー表示 → 手動で`npm run lint`
❌ 高度なGit可視化 → ターミナルで`git log`等
❌ シェルスクリプトの自動検証 → shellcheck CLI

### 推奨ワークフロー

```
1. コード編集（VSCode標準機能）
2. npm run format（コード整形）
3. npm run lint（品質チェック）
4. npm run build（ビルド）
5. npm run dev（動作確認）
6. git commit前: npm run validate
```

---

**拡張機能なしでも快適に開発できます！** 🎯

詳細なドキュメント:
- [HOW_TO_USE.md](./HOW_TO_USE.md): VSCode基本操作
- [README.md](./README.md): 設定リファレンス
- [../README.md](../README.md): プロジェクト全体のガイド
