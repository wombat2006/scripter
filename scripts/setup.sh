#!/bin/bash
set -euo pipefail

# Scripter セットアップスクリプト
# 新しい環境でScripterをセットアップする自動化スクリプト

# カラー定義
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ログ関数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# バナー表示
show_banner() {
    echo ""
    echo "═══════════════════════════════════════════"
    echo "   🎯 Scripter セットアップ"
    echo "═══════════════════════════════════════════"
    echo ""
}

# Node.jsバージョンチェック
check_nodejs() {
    log_info "Node.jsのバージョンを確認中..."

    if ! command -v node &> /dev/null; then
        log_error "Node.jsがインストールされていません"
        log_info "https://nodejs.org/ からインストールしてください"
        return 1
    fi

    local node_version=$(node --version | sed 's/v//')
    local major_version=$(echo $node_version | cut -d. -f1)

    if [ "$major_version" -lt 18 ]; then
        log_error "Node.js v18以上が必要です（現在: v$node_version）"
        return 1
    fi

    log_success "Node.js v$node_version ✓"
    return 0
}

# npmバージョンチェック
check_npm() {
    log_info "npmのバージョンを確認中..."

    if ! command -v npm &> /dev/null; then
        log_error "npmがインストールされていません"
        return 1
    fi

    local npm_version=$(npm --version)
    log_success "npm v$npm_version ✓"
    return 0
}

# Gitチェック
check_git() {
    log_info "Gitのバージョンを確認中..."

    if ! command -v git &> /dev/null; then
        log_warning "Gitがインストールされていません（オプション）"
        return 0
    fi

    local git_version=$(git --version | awk '{print $3}')
    log_success "Git v$git_version ✓"
    return 0
}

# 依存関係のインストール
install_dependencies() {
    log_info "依存関係をインストール中..."

    if [ -f "package-lock.json" ]; then
        log_info "package-lock.jsonが存在します。クリーンインストールを実行..."
        npm ci
    else
        npm install
    fi

    log_success "依存関係のインストール完了 ✓"
}

# ビルド
build_project() {
    log_info "TypeScriptをコンパイル中..."

    npm run build

    if [ ! -d "dist" ]; then
        log_error "ビルドに失敗しました（dist/ディレクトリが見つかりません）"
        return 1
    fi

    log_success "ビルド完了 ✓"
}

# 実行権限の付与
set_executable() {
    log_info "CLIに実行権限を付与中..."

    if [ -f "dist/cli.js" ]; then
        chmod +x dist/cli.js
        log_success "実行権限を付与 ✓"
    else
        log_warning "dist/cli.jsが見つかりません"
    fi
}

# .envファイルの作成
setup_env_file() {
    if [ ! -f ".env" ] && [ -f ".env.example" ]; then
        log_info ".envファイルを作成しますか？ (y/n)"
        read -r response

        if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
            cp .env.example .env
            log_success ".envファイルを作成しました"
            log_warning ".envファイルを編集して認証情報を設定してください"
            log_info "  $ nano .env"
        fi
    elif [ -f ".env" ]; then
        log_info ".envファイルは既に存在します ✓"
    fi
}

# ヘルスチェック
run_health_check() {
    log_info "動作確認を実行しますか？ (y/n)"
    read -r response

    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        log_info "ヘルスチェックを実行中..."

        if [ -f "dist/cli.js" ]; then
            ./dist/cli.js health || log_warning "APIへの疎通確認に失敗（認証情報が必要な場合があります）"
        else
            log_error "dist/cli.jsが見つかりません"
        fi
    fi
}

# VSCode拡張機能の推奨
recommend_vscode() {
    if command -v code &> /dev/null; then
        log_info ""
        log_info "VSCodeが検出されました"
        log_info "VSCodeで開発する場合は以下のコマンドを実行してください："
        log_info "  $ code ."
        log_info ""
        log_info "推奨拡張機能は自動的にインストールを提案されます"
    fi
}

# セットアップ完了メッセージ
show_completion() {
    echo ""
    echo "═══════════════════════════════════════════"
    echo "   ✅ セットアップ完了！"
    echo "═══════════════════════════════════════════"
    echo ""
    log_success "Scripterのセットアップが完了しました"
    echo ""
    echo "次のステップ："
    echo ""
    echo "1. 環境変数を設定（オプション）"
    echo "   $ nano .env"
    echo ""
    echo "2. インタラクティブモードで実行"
    echo "   $ npm run dev"
    echo ""
    echo "3. コマンドラインから実行"
    echo "   $ ./dist/cli.js generate --help"
    echo ""
    echo "4. VSCodeで開発"
    echo "   $ code ."
    echo ""
    echo "詳細なドキュメント："
    echo "  - README.md: 基本的な使い方"
    echo "  - SETUP_GUIDE.md: セットアップガイド"
    echo "  - .vscode/HOW_TO_USE.md: VSCode開発ガイド"
    echo ""
}

# メイン処理
main() {
    show_banner

    # プロジェクトルートにいるか確認
    if [ ! -f "package.json" ]; then
        log_error "package.jsonが見つかりません"
        log_error "プロジェクトルートで実行してください"
        exit 1
    fi

    # 必須ソフトウェアのチェック
    check_nodejs || exit 1
    check_npm || exit 1
    check_git

    echo ""

    # インストール
    install_dependencies
    echo ""

    # ビルド
    build_project
    echo ""

    # 実行権限
    set_executable
    echo ""

    # .env設定
    setup_env_file
    echo ""

    # ヘルスチェック
    run_health_check
    echo ""

    # VSCode推奨
    recommend_vscode

    # 完了メッセージ
    show_completion
}

# スクリプト実行
main "$@"
