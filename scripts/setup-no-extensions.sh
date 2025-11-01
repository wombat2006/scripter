#!/bin/bash
set -euo pipefail

# 拡張機能不要版セットアップスクリプト
# 社用PCなど拡張機能をインストールできない環境用

# カラー定義
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo ""
echo "═══════════════════════════════════════════"
echo "  🚫 拡張機能不要版セットアップ"
echo "═══════════════════════════════════════════"
echo ""

# プロジェクトルート確認
if [ ! -f "package.json" ]; then
    echo -e "${RED}[ERROR]${NC} package.jsonが見つかりません"
    echo "プロジェクトルートで実行してください"
    exit 1
fi

# バックアップ
echo -e "${BLUE}[INFO]${NC} 現在の設定をバックアップ中..."

if [ -f ".vscode/settings.json" ]; then
    cp .vscode/settings.json .vscode/settings.backup.json
    echo -e "${GREEN}[SUCCESS]${NC} settings.jsonをバックアップしました"
fi

if [ -f ".vscode/tasks.json" ]; then
    cp .vscode/tasks.json .vscode/tasks.backup.json
    echo -e "${GREEN}[SUCCESS]${NC} tasks.jsonをバックアップしました"
fi

# 拡張機能不要版に切り替え
echo ""
echo -e "${BLUE}[INFO]${NC} 拡張機能不要版の設定に切り替え中..."

cp .vscode/settings.minimal.json .vscode/settings.json
echo -e "${GREEN}[SUCCESS]${NC} settings.jsonを切り替えました"

cp .vscode/tasks.minimal.json .vscode/tasks.json
echo -e "${GREEN}[SUCCESS]${NC} tasks.jsonを切り替えました"

# Prettier依存関係の確認
echo ""
echo -e "${BLUE}[INFO]${NC} 依存関係を確認中..."

if ! npm list prettier > /dev/null 2>&1; then
    echo -e "${YELLOW}[WARNING]${NC} Prettierがインストールされていません"
    echo -e "${BLUE}[INFO]${NC} npm installを実行してください"

    read -p "今すぐインストールしますか？ (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install
    fi
fi

# 完了メッセージ
echo ""
echo "═══════════════════════════════════════════"
echo "  ✅ セットアップ完了！"
echo "═══════════════════════════════════════════"
echo ""
echo -e "${GREEN}[SUCCESS]${NC} 拡張機能不要版の設定が完了しました"
echo ""
echo "次のステップ："
echo ""
echo "1. VSCodeを再起動"
echo "   Ctrl+Shift+P → Developer: Reload Window"
echo ""
echo "2. コード品質チェック"
echo "   npm run lint       # Lint チェック"
echo "   npm run format     # フォーマット"
echo "   npm run validate   # すべての検証"
echo ""
echo "3. 開発開始"
echo "   npm run dev        # インタラクティブモード"
echo ""
echo "詳細なガイド："
echo "  .vscode/NO_EXTENSIONS_GUIDE.md"
echo ""
