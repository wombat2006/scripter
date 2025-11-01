#!/bin/bash
set -euo pipefail

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Scripter AI - VSCode Extension インストーラー${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo ""

# Check if VSCode is installed
if ! command -v code &> /dev/null; then
    echo -e "${RED}❌ VSCode (code コマンド) が見つかりません${NC}"
    echo -e "${YELLOW}VSCode をインストールして PATH に追加してください${NC}"
    exit 1
fi

echo -e "${GREEN}✅ VSCode が見つかりました${NC}"
echo ""

# Check if in extension directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ package.json が見つかりません${NC}"
    echo -e "${YELLOW}extension ディレクトリから実行してください${NC}"
    exit 1
fi

# Install dependencies
echo -e "${BLUE}📦 依存関係をインストール中...${NC}"
npm install
echo -e "${GREEN}✅ 依存関係のインストール完了${NC}"
echo ""

# Compile TypeScript
echo -e "${BLUE}🔨 TypeScript をコンパイル中...${NC}"
npm run compile
echo -e "${GREEN}✅ コンパイル完了${NC}"
echo ""

# Check if vsce is available
if ! npm list -g @vscode/vsce &> /dev/null; then
    echo -e "${YELLOW}⚠️  @vscode/vsce がグローバルにインストールされていません${NC}"
    echo -e "${BLUE}インストールしますか? (y/n)${NC}"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        echo -e "${BLUE}📦 @vscode/vsce をインストール中...${NC}"
        npm install -g @vscode/vsce
        echo -e "${GREEN}✅ インストール完了${NC}"
    else
        echo -e "${YELLOW}⚠️  VSIX パッケージの作成をスキップします${NC}"
        echo -e "${BLUE}開発モードでインストールします${NC}"

        # Install in development mode
        EXTENSION_DIR="$HOME/.vscode/extensions/scripter-ai-1.0.0"

        if [ -d "$EXTENSION_DIR" ]; then
            echo -e "${YELLOW}既存の拡張機能を削除中...${NC}"
            rm -rf "$EXTENSION_DIR"
        fi

        echo -e "${BLUE}拡張機能をコピー中...${NC}"
        mkdir -p "$EXTENSION_DIR"
        cp -r dist package.json README.md CHANGELOG.md resources "$EXTENSION_DIR/"

        echo -e "${GREEN}✅ 開発モードでインストール完了${NC}"
        echo ""
        echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
        echo -e "${GREEN}✅ インストール成功！${NC}"
        echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
        echo ""
        echo -e "${YELLOW}次のステップ:${NC}"
        echo -e "1. VSCode を再起動してください"
        echo -e "2. Ctrl+Shift+P で 'Scripter: Configure API Settings' を実行"
        echo -e "3. API 認証情報を入力"
        echo -e "4. Ctrl+Shift+P で 'Scripter: Generate Script' を実行"
        echo ""
        exit 0
    fi
fi

# Package extension
echo -e "${BLUE}📦 VSIX パッケージを作成中...${NC}"
npm run package
echo -e "${GREEN}✅ VSIX パッケージ作成完了${NC}"
echo ""

# Find VSIX file
VSIX_FILE=$(ls -t scripter-ai-*.vsix 2>/dev/null | head -1)

if [ -z "$VSIX_FILE" ]; then
    echo -e "${RED}❌ VSIX ファイルが見つかりません${NC}"
    exit 1
fi

echo -e "${GREEN}📦 VSIX ファイル: $VSIX_FILE${NC}"
echo ""

# Uninstall existing extension
if code --list-extensions | grep -q "scripter-ai"; then
    echo -e "${YELLOW}既存の拡張機能をアンインストール中...${NC}"
    code --uninstall-extension scripter-ai
    echo -e "${GREEN}✅ アンインストール完了${NC}"
    echo ""
fi

# Install extension
echo -e "${BLUE}🚀 拡張機能をインストール中...${NC}"
code --install-extension "$VSIX_FILE"
echo -e "${GREEN}✅ インストール完了${NC}"
echo ""

echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✅ インストール成功！${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "${YELLOW}次のステップ:${NC}"
echo -e "1. VSCode を再起動してください"
echo -e "2. Ctrl+Shift+P で 'Scripter: Configure API Settings' を実行"
echo -e "3. API 認証情報を入力:"
echo -e "   - Endpoint: ${GREEN}https://techsapo.com/api/v1/wall-bounce${NC}"
echo -e "   - Username: あなたの API ユーザー名"
echo -e "   - Password: あなたの API パスワード"
echo -e "4. Ctrl+Shift+P で 'Scripter: Generate Script' を実行"
echo ""
echo -e "${BLUE}詳細なガイド: README.md または INSTALLATION.md${NC}"
echo ""
