# 🚀 Scripter セットアップガイド

このガイドは、Scripterプロジェクトを別のPC（社用PC等）でセットアップする方法を説明します。

## 📋 目次

1. [前提条件](#前提条件)
2. [セットアップ手順](#セットアップ手順)
3. [環境別の設定](#環境別の設定)
4. [トラブルシューティング](#トラブルシューティング)

---

## 前提条件

### 必須ソフトウェア

以下がインストールされている必要があります：

#### 1. Node.js（v18以上）

**確認方法**:
```bash
node --version
```

**期待される出力**:
```
v22.9.0  # またはv18以上
```

**インストール方法**:
- **Windows**: [Node.js公式サイト](https://nodejs.org/)からインストーラーをダウンロード
- **macOS**: `brew install node`
- **Linux**: `sudo apt install nodejs npm` または `sudo yum install nodejs npm`

#### 2. Git

**確認方法**:
```bash
git --version
```

**インストール方法**:
- **Windows**: [Git for Windows](https://gitforwindows.org/)
- **macOS**: `brew install git`
- **Linux**: `sudo apt install git` または `sudo yum install git`

#### 3. VSCode（推奨）

**ダウンロード**: [Visual Studio Code](https://code.visualstudio.com/)

### オプション

- **curl/wget**: API疎通確認用
- **SSH鍵**: Gitリポジトリアクセス用

---

## セットアップ手順

### 方法1: Gitクローン（推奨）

#### ステップ 1: リポジトリをクローン

```bash
# HTTPSでクローン（認証情報が必要）
git clone https://github.com/your-org/scripter.git
cd scripter

# または、SSHでクローン（SSH鍵が設定済みの場合）
git clone git@github.com:your-org/scripter.git
cd scripter
```

#### ステップ 2: 依存関係をインストール

```bash
npm install
```

**期待される出力**:
```
added 437 packages, and audited 438 packages in 24s
```

#### ステップ 3: ビルド

```bash
npm run build
```

**期待される出力**:
```
> scripter@1.0.0 build
> tsc
```

`dist/`ディレクトリが作成されることを確認：
```bash
ls -la dist/
```

#### ステップ 4: 環境変数の設定（オプション）

```bash
# .envファイルを作成
cp .env.example .env

# エディタで編集
nano .env
```

`.env`の内容:
```bash
SCRIPTER_API_ENDPOINT=https://techsapo.com/api/v1/wall-bounce
SCRIPTER_API_USERNAME=your_username
SCRIPTER_API_PASSWORD=your_password
```

#### ステップ 5: 動作確認

```bash
# ヘルスチェック
npm run build && ./dist/cli.js health

# インタラクティブモード
npm run dev
```

### 方法2: ZIP/Tarballでの移植

Gitが使えない環境の場合：

#### ステップ 1: プロジェクトをアーカイブ（元のPC）

```bash
cd /ai/prj/scripter
tar -czf scripter-$(date +%Y%m%d).tar.gz \
  --exclude=node_modules \
  --exclude=dist \
  --exclude=.git \
  .
```

または

```bash
zip -r scripter-$(date +%Y%m%d).zip . \
  -x "node_modules/*" \
  -x "dist/*" \
  -x ".git/*"
```

#### ステップ 2: ファイル転送（社用PCへ）

**方法**:
- USBメモリ
- 社内ファイルサーバー
- メール添付（サイズ注意）
- クラウドストレージ（Teams, SharePoint等）

#### ステップ 3: 展開（社用PC）

```bash
# Tarball
tar -xzf scripter-20251101.tar.gz
cd scripter

# ZIP
unzip scripter-20251101.zip
cd scripter
```

#### ステップ 4: 以降は方法1のステップ2〜5と同じ

---

## 環境別の設定

### Windows環境

#### PowerShellでの実行

**問題**: スクリプト実行が無効化されている

**解決方法**:
```powershell
# 実行ポリシーを確認
Get-ExecutionPolicy

# 一時的に有効化（現在のセッションのみ）
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# 永続的に有効化（管理者権限）
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

#### Node.jsパスの設定

**問題**: `node`コマンドが見つからない

**解決方法**:
```powershell
# パスを確認
$env:PATH

# Node.jsのインストールパスを追加（例）
$env:PATH += ";C:\Program Files\nodejs"

# 永続的に設定（システム環境変数）
# システム設定 → 詳細設定 → 環境変数
```

#### CLIの実行

```powershell
# PowerShellでは以下のように実行
node dist\cli.js generate
npm run dev
```

### macOS環境

#### Homebrewのインストール（未インストールの場合）

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### 依存関係のインストール

```bash
# Node.js
brew install node

# Git
brew install git
```

#### 実行権限の付与

```bash
chmod +x dist/cli.js
```

### Linux環境（社内サーバー等）

#### Node.js v18+のインストール

**Ubuntu/Debian**:
```bash
# NodeSource リポジトリを追加
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -

# インストール
sudo apt-get install -y nodejs
```

**RHEL/CentOS/AlmaLinux**:
```bash
# NodeSource リポジトリを追加
curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash -

# インストール
sudo yum install -y nodejs
```

#### ビルドツールのインストール（必要な場合）

```bash
# Ubuntu/Debian
sudo apt-get install -y build-essential

# RHEL/CentOS
sudo yum groupinstall "Development Tools"
```

---

## プロキシ環境での設定

### NPMプロキシ設定

社内プロキシ環境の場合：

```bash
# プロキシを設定
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080

# 認証付きプロキシ
npm config set proxy http://username:password@proxy.company.com:8080
npm config set https-proxy http://username:password@proxy.company.com:8080

# 確認
npm config get proxy
npm config get https-proxy

# プロキシを経由しないホスト（オプション）
npm config set noproxy "localhost,127.0.0.1,*.company.com"
```

### Gitプロキシ設定

```bash
# HTTPプロキシ
git config --global http.proxy http://proxy.company.com:8080
git config --global https.proxy http://proxy.company.com:8080

# 確認
git config --global --get http.proxy
```

---

## SSHキーの設定

### 新しいSSH鍵の生成（社用PC）

```bash
# SSH鍵を生成
ssh-keygen -t ed25519 -C "your.email@company.com"

# または、RSA形式
ssh-keygen -t rsa -b 4096 -C "your.email@company.com"

# 鍵の場所を確認
ls -la ~/.ssh/
```

**出力例**:
```
id_ed25519       # 秘密鍵
id_ed25519.pub   # 公開鍵
```

### GitHubに公開鍵を追加

```bash
# 公開鍵をクリップボードにコピー
cat ~/.ssh/id_ed25519.pub

# または（Windowsの場合）
type %USERPROFILE%\.ssh\id_ed25519.pub
```

**GitHub操作**:
1. GitHub → Settings → SSH and GPG keys
2. "New SSH key"をクリック
3. コピーした公開鍵を貼り付け
4. "Add SSH key"をクリック

### SSH接続テスト

```bash
ssh -T git@github.com
```

**期待される出力**:
```
Hi username! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## VSCode設定の同期

### 方法1: Settings Sync（推奨）

**ステップ 1**: 元のPCでSettings Syncを有効化

```
VSCode → File → Preferences → Settings Sync is On
→ Sign in with GitHub/Microsoft
```

**ステップ 2**: 社用PCで同じアカウントでサインイン

```
VSCode → File → Preferences → Turn on Settings Sync
→ 同じアカウントでサインイン
```

**同期される内容**:
- ✅ 設定（settings.json）
- ✅ キーバインド
- ✅ 拡張機能
- ✅ スニペット
- ✅ UIの状態

**同期されない内容**:
- ❌ プロジェクト固有の設定（.vscode/）
- ❌ 環境変数

### 方法2: 手動でコピー

プロジェクト固有の設定は手動でコピーされます（Gitクローンに含まれる）：

```
.vscode/
├── settings.json      # エディタ設定
├── launch.json       # デバッグ設定
├── tasks.json        # タスク設定
├── extensions.json   # 推奨拡張機能
└── snippets.code-snippets  # スニペット
```

---

## 拡張機能のインストール

### 自動インストール（推奨）

VSCodeでプロジェクトを開くと、自動的に推奨拡張機能のインストールを提案されます。

```
┌─────────────────────────────────────────┐
│ This workspace has extension            │
│ recommendations.                        │
│                                         │
│  [Install All]  [Show Recommendations]  │
└─────────────────────────────────────────┘
```

**"Install All"**をクリック。

### 手動インストール

```bash
# コマンドラインから一括インストール
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension eamodio.gitlens
code --install-extension timonwong.shellcheck
code --install-extension ms-python.python
```

または、`extensions.json`のリストを参照してVSCode UIからインストール。

---

## 環境変数の設定

### Windows

#### 方法1: システム環境変数（永続）

1. `Win + X` → システム
2. システムの詳細設定
3. 環境変数
4. "ユーザー環境変数"または"システム環境変数"
5. "新規"をクリック

**変数**:
```
SCRIPTER_API_ENDPOINT=https://techsapo.com/api/v1/wall-bounce
SCRIPTER_API_USERNAME=your_username
SCRIPTER_API_PASSWORD=your_password
```

#### 方法2: PowerShell（一時）

```powershell
$env:SCRIPTER_API_USERNAME="your_username"
$env:SCRIPTER_API_PASSWORD="your_password"
```

### macOS/Linux

#### 方法1: .bashrc/.zshrc（永続）

```bash
# ~/.bashrc または ~/.zshrc に追加
export SCRIPTER_API_ENDPOINT="https://techsapo.com/api/v1/wall-bounce"
export SCRIPTER_API_USERNAME="your_username"
export SCRIPTER_API_PASSWORD="your_password"

# 反映
source ~/.bashrc  # または source ~/.zshrc
```

#### 方法2: .env.local（プロジェクト固有）

```bash
# プロジェクトルートに .env.local を作成
cat > .env.local << EOF
SCRIPTER_API_ENDPOINT=https://techsapo.com/api/v1/wall-bounce
SCRIPTER_API_USERNAME=your_username
SCRIPTER_API_PASSWORD=your_password
EOF

# .gitignore に追加済み（コミットされない）
```

---

## トラブルシューティング

### 問題1: npm installが失敗する

#### 症状
```
npm ERR! network request to https://registry.npmjs.org/... failed
```

#### 解決方法

**原因1: プロキシ設定が必要**
```bash
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080
```

**原因2: SSL証明書エラー**
```bash
# 一時的にSSL検証を無効化（推奨しない）
npm config set strict-ssl false

# または、会社のCA証明書を設定
npm config set cafile /path/to/company-ca.crt
```

**原因3: レジストリの問題**
```bash
# ミラーレジストリを使用
npm config set registry https://registry.npm.taobao.org/

# または、公式レジストリに戻す
npm config set registry https://registry.npmjs.org/
```

### 問題2: 実行権限エラー（Linux/macOS）

#### 症状
```
bash: ./dist/cli.js: Permission denied
```

#### 解決方法
```bash
chmod +x dist/cli.js
```

### 問題3: TypeScriptのビルドエラー

#### 症状
```
error TS2307: Cannot find module 'axios' or its corresponding type declarations.
```

#### 解決方法
```bash
# 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 問題4: VSCodeでTypeScriptエラーが出る

#### 解決方法

**ステップ 1**: TypeScriptバージョンを確認
```
VSCode右下 → TypeScriptのバージョンをクリック → Use Workspace Version
```

**ステップ 2**: VSCodeを再起動
```
Ctrl+Shift+P → Developer: Reload Window
```

### 問題5: 認証エラー（401 Unauthorized）

#### 症状
```
✖ Wall-Bounce API error: 401 Unauthorized
```

#### 解決方法

**確認1**: 環境変数が設定されているか
```bash
# Windows
echo $env:SCRIPTER_API_USERNAME
echo $env:SCRIPTER_API_PASSWORD

# macOS/Linux
echo $SCRIPTER_API_USERNAME
echo $SCRIPTER_API_PASSWORD
```

**確認2**: .envファイルが存在するか
```bash
cat .env
```

**確認3**: 認証情報が正しいか
```bash
# curlでテスト
curl -u username:password https://techsapo.com/api/v1/wall-bounce/
```

---

## チェックリスト

セットアップ完了後、以下を確認してください：

### ソフトウェア
- [ ] Node.js v18+ がインストールされている
- [ ] npm が動作する
- [ ] Git がインストールされている
- [ ] VSCode がインストールされている（推奨）

### プロジェクト
- [ ] プロジェクトが取得できている（git clone または解凍）
- [ ] `npm install` が成功している
- [ ] `npm run build` が成功している
- [ ] `dist/` ディレクトリが存在する

### 環境変数（オプション）
- [ ] `SCRIPTER_API_USERNAME` が設定されている
- [ ] `SCRIPTER_API_PASSWORD` が設定されている
- [ ] `.env` ファイルが存在する（または環境変数で設定済み）

### VSCode
- [ ] プロジェクトがVSCodeで開ける
- [ ] 推奨拡張機能がインストールされている
- [ ] TypeScriptバージョンが"Use Workspace Version"
- [ ] F5キーでデバッグが起動する

### 動作確認
- [ ] `npm run dev` でインタラクティブモードが起動する
- [ ] `./dist/cli.js health` で疎通確認ができる（認証情報が必要）
- [ ] サンプルスクリプトが生成できる

---

## 🚀 次のステップ

セットアップ完了後は、以下のドキュメントを参照してください：

- **[README.md](./README.md)** - 基本的な使い方
- **[.vscode/HOW_TO_USE.md](./.vscode/HOW_TO_USE.md)** - VSCodeでの開発方法
- **[DOCS_GUIDE.md](./DOCS_GUIDE.md)** - ドキュメント全体の案内

---

**別のPCでも快適にScripterを使いましょう！** 🎯
