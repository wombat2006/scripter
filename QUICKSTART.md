# ⚡ Scripter クイックスタート

5分でScripterを使い始めるためのガイドです。

## 🎯 目的別クイックスタート

### 【パターンA】このPCで初めて使う

```bash
# ステップ 1: 依存関係をインストール
cd /ai/prj/scripter
npm install

# ステップ 2: ビルド
npm run build

# ステップ 3: 実行！
npm run dev
```

→ 完了！対話形式でスクリプトを生成できます。

---

### 【パターンB】社用PCにセットアップする

#### 方法1: 自動セットアップ（推奨）

```bash
# ステップ 1: プロジェクトを取得
git clone https://github.com/your-org/scripter.git
cd scripter

# ステップ 2: 自動セットアップスクリプトを実行
# Linux/macOS
./scripts/setup.sh

# Windows (PowerShell)
.\scripts\setup.ps1
```

→ 完了！すべて自動でセットアップされます。

#### 方法2: 手動セットアップ

```bash
# ステップ 1: Node.js v18+がインストールされているか確認
node --version  # v18以上か確認

# ステップ 2: プロジェクトを取得
git clone https://github.com/your-org/scripter.git
cd scripter

# ステップ 3: セットアップ
npm install
npm run build

# ステップ 4: 実行
npm run dev
```

**詳細は [SETUP_GUIDE.md](./SETUP_GUIDE.md) を参照**

---

### 【パターンC】VSCodeで開発する

```bash
# ステップ 1: プロジェクトをVSCodeで開く
cd /ai/prj/scripter
code .

# ステップ 2: 推奨拡張機能をインストール
# （通知が表示されるので "Install All" をクリック）

# ステップ 3: F5キーを押す

# ステップ 4: "🚀 Run CLI (Interactive)" を選択
```

→ 完了！デバッグモードで実行されます。

**詳細は [.vscode/HOW_TO_USE.md](.vscode/HOW_TO_USE.md) を参照**

---

## 📝 最初のスクリプト生成

### インタラクティブモード

```bash
npm run dev
```

**対話形式で質問に答えるだけ**:

```
? Select script language: 🐚 Bash
? Describe what the script should do: システムのCPU使用率を監視する
? Select complexity level: Moderate
? Additional context:
```

→ スクリプトが生成されます！

### コマンドラインモード

```bash
./dist/cli.js generate \
  --language bash \
  --description "システムのCPU使用率を監視する" \
  --output monitor.sh \
  --executable
```

→ `monitor.sh` が生成されます！

---

## 🔑 認証情報の設定（オプション）

Wall-Bounce APIを使用する場合、認証情報が必要です。

### 方法1: 環境変数

```bash
# Linux/macOS
export SCRIPTER_API_USERNAME=your_username
export SCRIPTER_API_PASSWORD=your_password

# Windows (PowerShell)
$env:SCRIPTER_API_USERNAME="your_username"
$env:SCRIPTER_API_PASSWORD="your_password"
```

### 方法2: .envファイル

```bash
# .envファイルを作成
cp .env.example .env

# 編集
nano .env  # または notepad .env (Windows)
```

`.env`の内容:
```bash
SCRIPTER_API_USERNAME=your_username
SCRIPTER_API_PASSWORD=your_password
```

---

## ✅ 動作確認

### ヘルスチェック

```bash
./dist/cli.js health
```

**成功時**:
```
✔ Wall-Bounce API is healthy
```

**失敗時（認証が必要）**:
```
✖ Wall-Bounce API is unavailable
```

→ 認証情報を設定してください。

---

## 🚀 次のステップ

### 基本的な使い方を学ぶ

→ [README.md](./README.md) を読む

### VSCodeでの開発方法を学ぶ

→ [.vscode/HOW_TO_USE.md](.vscode/HOW_TO_USE.md) を読む

### サンプルを見る

→ [examples/README.md](./examples/README.md) を読む

### 詳細なドキュメントを探す

→ [DOCS_GUIDE.md](./DOCS_GUIDE.md) を読む

---

## 🆘 よくある問題

### Q1: `node: command not found`

**A**: Node.jsがインストールされていません。

→ https://nodejs.org/ からインストール

### Q2: `npm install` が失敗する

**A**: プロキシ設定が必要な場合があります。

```bash
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080
```

→ 詳細は [SETUP_GUIDE.md#プロキシ環境での設定](./SETUP_GUIDE.md#プロキシ環境での設定)

### Q3: 認証エラー（401 Unauthorized）

**A**: 認証情報を設定してください。

→ 上記「認証情報の設定」を参照

### Q4: TypeScriptのビルドエラー

**A**: 依存関係を再インストール。

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 全ドキュメント一覧

| ドキュメント | 説明 | 推奨 |
|--------------|------|------|
| **QUICKSTART.md** | このファイル。5分で始める | ⭐⭐⭐ |
| [README.md](./README.md) | 基本的な使い方 | ⭐⭐⭐ |
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | 詳細なセットアップ手順 | ⭐⭐ |
| [DOCS_GUIDE.md](./DOCS_GUIDE.md) | ドキュメント全体の案内 | ⭐⭐ |
| [CLAUDE.md](./CLAUDE.md) | 開発者向けアーキテクチャ | ⭐ |
| [.vscode/HOW_TO_USE.md](.vscode/HOW_TO_USE.md) | VSCode開発ガイド | ⭐⭐⭐ |
| [.vscode/INDEX.md](.vscode/INDEX.md) | VSCodeドキュメント索引 | ⭐⭐ |
| [examples/README.md](./examples/README.md) | サンプル使用例 | ⭐⭐ |

---

**すぐに始めましょう！** 🎯
