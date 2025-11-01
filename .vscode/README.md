# VSCode Configuration for Scripter

このディレクトリには、Scripterプロジェクト開発用のVSCode設定が含まれています。

> 📖 **詳細なステップバイステップガイドは [HOW_TO_USE.md](./HOW_TO_USE.md) を参照してください**

## 📁 ファイル構成

### `settings.json`
プロジェクト固有のエディタ設定：
- **フォーマット**: 保存時に自動フォーマット（Prettier + ESLint）
- **TypeScript**: ワークスペースのTypeScriptバージョンを使用
- **ファイル監視**: `node_modules/`と`dist/`を除外
- **自動保存**: 1秒後に自動保存
- **カラーテーマ**: TechSapo配色（Activity Bar、Status Bar）

### `launch.json`
デバッグ設定（F5で起動）：

| 設定名 | 説明 |
|--------|------|
| 🚀 Run CLI (Interactive) | インタラクティブモードで実行 |
| 🐛 Debug CLI (Interactive) | インタラクティブモードでデバッグ |
| 🔨 Generate Bash Script | Bashスクリプト生成例 |
| 🐍 Generate Python Script | Pythonスクリプト生成例 |
| 🏥 Health Check | Wall-Bounce API疎通確認 |
| 🧪 Run Tests | テスト実行 |
| 🔧 Debug Single File | 現在開いているファイルをデバッグ |

### `tasks.json`
ビルド・テストタスク（`Ctrl+Shift+B`）：

| タスク名 | 説明 | ショートカット |
|----------|------|----------------|
| 🔨 Build | TypeScriptコンパイル | `Ctrl+Shift+B` |
| 🔄 Build Watch | ウォッチモードでビルド | - |
| 🚀 Run Dev | 開発モードで実行 | - |
| 🧪 Run Tests | テスト実行 | - |
| 🔍 Lint | ESLint実行 | - |
| 🧹 Clean | ビルド成果物削除 | - |
| 📦 Install Dependencies | npm install | - |
| 🏥 Health Check | API疎通確認 | - |
| 🎯 Generate Bash Example | Bashスクリプト生成 | - |
| 🐍 Generate Python Example | Pythonスクリプト生成 | - |
| 🔧 Full Rebuild | クリーン→インストール→ビルド | - |

### `extensions.json`
推奨拡張機能（自動インストールを提案）：

**必須**:
- ESLint: コード品質チェック
- Prettier: コードフォーマット
- TypeScript: 言語サポート

**推奨**:
- GitLens: Git機能拡張
- ShellCheck: シェルスクリプト検証
- Python: Python開発サポート
- REST Client: API テスト

### `snippets.code-snippets`
カスタムスニペット：

| プレフィックス | 説明 |
|----------------|------|
| `gen-script` | Wall-Bounceスクリプト生成コード |
| `tsfunc` | TypeScript関数 + JSDoc |
| `wb-request` | Wall-Bounce APIリクエスト |
| `script-req` | ScriptRequirementsオブジェクト |
| `trycatch` | Try-catchブロック |
| `cmd-command` | Commander.jsコマンド定義 |
| `inquirer` | Inquirer.jsプロンプト |

## 🚀 使い方

### 1. VSCodeで開く

```bash
cd /ai/prj/scripter
code .
```

### 2. 推奨拡張機能をインストール

VSCodeが起動したら、右下に通知が表示されます：
```
This workspace has extension recommendations.
```

「Install All」をクリックして推奨拡張機能をインストール。

### 3. デバッグ実行

1. `F5`キーを押す
2. 実行したい設定を選択（例: 🚀 Run CLI (Interactive)）
3. デバッガーが起動

または、左サイドバーの「Run and Debug」アイコンから選択。

### 4. タスク実行

1. `Ctrl+Shift+P` → "Tasks: Run Task"
2. 実行したいタスクを選択

または、`Ctrl+Shift+B` でデフォルトビルドタスク実行。

### 5. スニペット使用

1. TypeScriptファイルを開く
2. `gen-script` と入力して `Tab`
3. Wall-Bounce生成コードのテンプレートが挿入される

## 🎨 ショートカット

| キー | 動作 |
|------|------|
| `F5` | デバッグ開始 |
| `Ctrl+Shift+B` | ビルド |
| `Ctrl+Shift+P` | コマンドパレット |
| `Ctrl+P` | ファイル検索 |
| `Ctrl+Shift+F` | 全体検索 |
| `Ctrl+` ` | ターミナル表示/非表示 |
| `Ctrl+/` | コメントトグル |
| `Alt+Shift+F` | フォーマット |

## 🔧 カスタマイズ

### 認証情報の設定

デバッグ設定で認証が必要な場合、環境変数を設定：

```json
// launch.json の任意の設定に追加
{
  "env": {
    "SCRIPTER_API_USERNAME": "your_username",
    "SCRIPTER_API_PASSWORD": "your_password"
  }
}
```

または、`.env`ファイルを作成：

```bash
cp .env.example .env
# Edit .env with your credentials
```

### カラーテーマ変更

`settings.json`の`workbench.colorCustomizations`を編集：

```json
"workbench.colorCustomizations": {
  "activityBar.background": "#your_color",
  "statusBar.background": "#your_color"
}
```

## 🐛 トラブルシューティング

### TypeScriptエラーが表示される

1. `Ctrl+Shift+P` → "TypeScript: Select TypeScript Version"
2. "Use Workspace Version"を選択

### ESLintが動作しない

1. `Ctrl+Shift+P` → "ESLint: Restart ESLint Server"
2. それでも動作しない場合：
   ```bash
   npm install
   npm run build
   ```

### デバッガーが起動しない

1. `ts-node`がインストールされているか確認：
   ```bash
   npm list ts-node
   ```
2. なければインストール：
   ```bash
   npm install --save-dev ts-node
   ```

## 📚 参考リンク

- [VSCode Debugging](https://code.visualstudio.com/docs/editor/debugging)
- [VSCode Tasks](https://code.visualstudio.com/docs/editor/tasks)
- [TypeScript in VSCode](https://code.visualstudio.com/docs/languages/typescript)
- [Node.js Debugging](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)

---

**Happy Coding! 🎯**
