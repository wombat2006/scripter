# Installation Guide

## インストール方法

### 方法1: VSIX ファイルからインストール（推奨）

1. **拡張機能をビルド**

```bash
cd /ai/prj/scripter/extension
npm install
npm run compile
npm run package
```

2. **VSCode にインストール**

```bash
code --install-extension scripter-ai-1.0.0.vsix
```

または VSCode UI から:
- 拡張機能ビュー（Ctrl+Shift+X）を開く
- 右上の「…」メニューをクリック
- 「VSIX からのインストール...」を選択
- `scripter-ai-1.0.0.vsix` を選択

3. **VSCode を再起動**

### 方法2: 開発モードでインストール

1. **プロジェクトをビルド**

```bash
cd /ai/prj/scripter/extension
npm install
npm run compile
```

2. **VSCode でデバッグ**

- VSCode で `/ai/prj/scripter/extension` を開く
- F5 を押す
- 新しい VSCode ウィンドウが開きます（拡張機能有効）

### 方法3: シンボリックリンク（開発者向け）

```bash
cd /ai/prj/scripter/extension
npm install
npm run compile
ln -s $(pwd) ~/.vscode/extensions/scripter-ai-1.0.0
```

## API 設定

インストール後、最初に API を設定する必要があります:

1. **コマンドパレットを開く**: Ctrl+Shift+P (Mac: Cmd+Shift+P)

2. **設定コマンドを実行**: `Scripter: Configure API Settings`

3. **認証情報を入力**:
   - API Endpoint: `https://techsapo.com/api/v1/wall-bounce`
   - Username: あなたの API ユーザー名
   - Password: あなたの API パスワード

## 動作確認

1. **コマンドパレットを開く**: Ctrl+Shift+P

2. **スクリプト生成を実行**: `Scripter: Generate Script`

3. **言語を選択**: 例: Bash

4. **要件を入力**: 例: "システム監視スクリプト"

5. **生成されたスクリプトを確認**

## トラブルシューティング

### 拡張機能が認識されない

```bash
# VSCode を完全に再起動
code --uninstall-extension scripter-ai
code --install-extension scripter-ai-1.0.0.vsix
```

### コマンドが表示されない

1. コマンドパレット（Ctrl+Shift+P）で "Developer: Reload Window" を実行
2. 拡張機能ビューで Scripter AI が有効になっているか確認

### ビルドエラー

```bash
# 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install
npm run compile
```

### API 接続エラー

1. API 設定を再確認: `Scripter: Configure API Settings`
2. ネットワーク接続を確認
3. ファイアウォール設定を確認

## アンインストール

### VSCode UI から

1. 拡張機能ビュー（Ctrl+Shift+X）を開く
2. "Scripter AI" を検索
3. 歯車アイコン → "アンインストール"

### コマンドラインから

```bash
code --uninstall-extension scripter-ai
```

## 次のステップ

- [README.md](README.md) - 使い方の詳細
- [CHANGELOG.md](CHANGELOG.md) - 変更履歴
- `/ai/prj/scripter/extension/.vscode/` - VSCode 設定例

---

**Support**: support@techsapo.com
