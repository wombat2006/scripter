# 拡張機能不要版セットアップスクリプト (PowerShell)
# 社用PCなど拡張機能をインストールできない環境用

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  🚫 拡張機能不要版セットアップ" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# プロジェクトルート確認
if (-not (Test-Path "package.json")) {
    Write-Host "[ERROR] package.jsonが見つかりません" -ForegroundColor Red
    Write-Host "プロジェクトルートで実行してください"
    exit 1
}

# バックアップ
Write-Host "[INFO] 現在の設定をバックアップ中..." -ForegroundColor Cyan

if (Test-Path ".vscode\settings.json") {
    Copy-Item ".vscode\settings.json" ".vscode\settings.backup.json"
    Write-Host "[SUCCESS] settings.jsonをバックアップしました" -ForegroundColor Green
}

if (Test-Path ".vscode\tasks.json") {
    Copy-Item ".vscode\tasks.json" ".vscode\tasks.backup.json"
    Write-Host "[SUCCESS] tasks.jsonをバックアップしました" -ForegroundColor Green
}

# 拡張機能不要版に切り替え
Write-Host ""
Write-Host "[INFO] 拡張機能不要版の設定に切り替え中..." -ForegroundColor Cyan

Copy-Item ".vscode\settings.minimal.json" ".vscode\settings.json"
Write-Host "[SUCCESS] settings.jsonを切り替えました" -ForegroundColor Green

Copy-Item ".vscode\tasks.minimal.json" ".vscode\tasks.json"
Write-Host "[SUCCESS] tasks.jsonを切り替えました" -ForegroundColor Green

# Prettier依存関係の確認
Write-Host ""
Write-Host "[INFO] 依存関係を確認中..." -ForegroundColor Cyan

try {
    $null = npm list prettier 2>$null
}
catch {
    Write-Host "[WARNING] Prettierがインストールされていません" -ForegroundColor Yellow
    Write-Host "[INFO] npm installを実行してください" -ForegroundColor Cyan

    $response = Read-Host "今すぐインストールしますか？ (y/n)"
    if ($response -match "^[Yy]") {
        npm install
    }
}

# 完了メッセージ
Write-Host ""
Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  ✅ セットアップ完了！" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "[SUCCESS] 拡張機能不要版の設定が完了しました" -ForegroundColor Green
Write-Host ""
Write-Host "次のステップ："
Write-Host ""
Write-Host "1. VSCodeを再起動"
Write-Host "   Ctrl+Shift+P → Developer: Reload Window"
Write-Host ""
Write-Host "2. コード品質チェック"
Write-Host "   npm run lint       # Lint チェック"
Write-Host "   npm run format     # フォーマット"
Write-Host "   npm run validate   # すべての検証"
Write-Host ""
Write-Host "3. 開発開始"
Write-Host "   npm run dev        # インタラクティブモード"
Write-Host ""
Write-Host "詳細なガイド:"
Write-Host "  .vscode\NO_EXTENSIONS_GUIDE.md"
Write-Host ""
