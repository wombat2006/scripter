# Scripter セットアップスクリプト (PowerShell)
# 新しいWindows環境でScripterをセットアップする自動化スクリプト

# カラー定義
$ErrorColor = "Red"
$SuccessColor = "Green"
$WarningColor = "Yellow"
$InfoColor = "Cyan"

# ログ関数
function Write-Info {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor $InfoColor
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor $SuccessColor
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor $WarningColor
}

function Write-ErrorMessage {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor $ErrorColor
}

# バナー表示
function Show-Banner {
    Write-Host ""
    Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host "   🎯 Scripter セットアップ" -ForegroundColor Cyan
    Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
}

# Node.jsバージョンチェック
function Test-NodeJS {
    Write-Info "Node.jsのバージョンを確認中..."

    try {
        $nodeVersion = node --version
        $versionNumber = $nodeVersion -replace 'v', ''
        $majorVersion = [int]($versionNumber -split '\.')[0]

        if ($majorVersion -lt 18) {
            Write-ErrorMessage "Node.js v18以上が必要です（現在: $nodeVersion）"
            return $false
        }

        Write-Success "Node.js $nodeVersion ✓"
        return $true
    }
    catch {
        Write-ErrorMessage "Node.jsがインストールされていません"
        Write-Info "https://nodejs.org/ からインストールしてください"
        return $false
    }
}

# npmバージョンチェック
function Test-NPM {
    Write-Info "npmのバージョンを確認中..."

    try {
        $npmVersion = npm --version
        Write-Success "npm v$npmVersion ✓"
        return $true
    }
    catch {
        Write-ErrorMessage "npmがインストールされていません"
        return $false
    }
}

# Gitチェック
function Test-Git {
    Write-Info "Gitのバージョンを確認中..."

    try {
        $gitVersion = git --version
        Write-Success "$gitVersion ✓"
        return $true
    }
    catch {
        Write-Warning "Gitがインストールされていません（オプション）"
        return $true  # オプションなのでエラーにしない
    }
}

# 実行ポリシーのチェックと設定
function Test-ExecutionPolicy {
    Write-Info "PowerShell実行ポリシーを確認中..."

    $currentPolicy = Get-ExecutionPolicy -Scope CurrentUser

    if ($currentPolicy -eq "Restricted") {
        Write-Warning "PowerShellスクリプトの実行が無効化されています"
        Write-Info "実行ポリシーを変更しますか？ (y/n)"

        $response = Read-Host

        if ($response -match "^[Yy]") {
            try {
                Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
                Write-Success "実行ポリシーをRemoteSignedに変更しました ✓"
            }
            catch {
                Write-ErrorMessage "実行ポリシーの変更に失敗しました"
                Write-Info "管理者として以下のコマンドを実行してください："
                Write-Info "  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned"
            }
        }
    }
    else {
        Write-Success "実行ポリシー: $currentPolicy ✓"
    }
}

# 依存関係のインストール
function Install-Dependencies {
    Write-Info "依存関係をインストール中..."

    try {
        if (Test-Path "package-lock.json") {
            Write-Info "package-lock.jsonが存在します。クリーンインストールを実行..."
            npm ci
        }
        else {
            npm install
        }

        Write-Success "依存関係のインストール完了 ✓"
        return $true
    }
    catch {
        Write-ErrorMessage "依存関係のインストールに失敗しました"
        Write-ErrorMessage $_.Exception.Message
        return $false
    }
}

# ビルド
function Build-Project {
    Write-Info "TypeScriptをコンパイル中..."

    try {
        npm run build

        if (-not (Test-Path "dist")) {
            Write-ErrorMessage "ビルドに失敗しました（dist\ディレクトリが見つかりません）"
            return $false
        }

        Write-Success "ビルド完了 ✓"
        return $true
    }
    catch {
        Write-ErrorMessage "ビルドに失敗しました"
        Write-ErrorMessage $_.Exception.Message
        return $false
    }
}

# .envファイルの作成
function Setup-EnvFile {
    if (-not (Test-Path ".env") -and (Test-Path ".env.example")) {
        Write-Info ".envファイルを作成しますか？ (y/n)"
        $response = Read-Host

        if ($response -match "^[Yy]") {
            Copy-Item ".env.example" ".env"
            Write-Success ".envファイルを作成しました"
            Write-Warning ".envファイルを編集して認証情報を設定してください"
            Write-Info "  notepad .env"
        }
    }
    elseif (Test-Path ".env") {
        Write-Info ".envファイルは既に存在します ✓"
    }
}

# ヘルスチェック
function Invoke-HealthCheck {
    Write-Info "動作確認を実行しますか？ (y/n)"
    $response = Read-Host

    if ($response -match "^[Yy]") {
        Write-Info "ヘルスチェックを実行中..."

        if (Test-Path "dist\cli.js") {
            try {
                node dist\cli.js health
            }
            catch {
                Write-Warning "APIへの疎通確認に失敗（認証情報が必要な場合があります）"
            }
        }
        else {
            Write-ErrorMessage "dist\cli.jsが見つかりません"
        }
    }
}

# VSCode拡張機能の推奨
function Show-VSCodeRecommendation {
    try {
        $codeVersion = code --version 2>$null

        if ($LASTEXITCODE -eq 0) {
            Write-Info ""
            Write-Info "VSCodeが検出されました"
            Write-Info "VSCodeで開発する場合は以下のコマンドを実行してください："
            Write-Info "  code ."
            Write-Info ""
            Write-Info "推奨拡張機能は自動的にインストールを提案されます"
        }
    }
    catch {
        # VSCodeがインストールされていない場合は何もしない
    }
}

# セットアップ完了メッセージ
function Show-Completion {
    Write-Host ""
    Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host "   ✅ セットアップ完了！" -ForegroundColor Cyan
    Write-Host "═══════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
    Write-Success "Scripterのセットアップが完了しました"
    Write-Host ""
    Write-Host "次のステップ："
    Write-Host ""
    Write-Host "1. 環境変数を設定（オプション）"
    Write-Host "   notepad .env"
    Write-Host ""
    Write-Host "2. インタラクティブモードで実行"
    Write-Host "   npm run dev"
    Write-Host ""
    Write-Host "3. コマンドラインから実行"
    Write-Host "   node dist\cli.js generate --help"
    Write-Host ""
    Write-Host "4. VSCodeで開発"
    Write-Host "   code ."
    Write-Host ""
    Write-Host "詳細なドキュメント："
    Write-Host "  - README.md: 基本的な使い方"
    Write-Host "  - SETUP_GUIDE.md: セットアップガイド"
    Write-Host "  - .vscode\HOW_TO_USE.md: VSCode開発ガイド"
    Write-Host ""
}

# メイン処理
function Main {
    Show-Banner

    # プロジェクトルートにいるか確認
    if (-not (Test-Path "package.json")) {
        Write-ErrorMessage "package.jsonが見つかりません"
        Write-ErrorMessage "プロジェクトルートで実行してください"
        exit 1
    }

    # 実行ポリシーのチェック
    Test-ExecutionPolicy
    Write-Host ""

    # 必須ソフトウェアのチェック
    if (-not (Test-NodeJS)) { exit 1 }
    if (-not (Test-NPM)) { exit 1 }
    Test-Git

    Write-Host ""

    # インストール
    if (-not (Install-Dependencies)) { exit 1 }
    Write-Host ""

    # ビルド
    if (-not (Build-Project)) { exit 1 }
    Write-Host ""

    # .env設定
    Setup-EnvFile
    Write-Host ""

    # ヘルスチェック
    Invoke-HealthCheck
    Write-Host ""

    # VSCode推奨
    Show-VSCodeRecommendation

    # 完了メッセージ
    Show-Completion
}

# スクリプト実行
Main
