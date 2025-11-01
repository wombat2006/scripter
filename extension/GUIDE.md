# Scripter AI Extension - 完全ガイド

## 📚 目次

1. [インストール](#インストール)
2. [初期設定](#初期設定)
3. [基本的な使い方](#基本的な使い方)
4. [コマンド一覧](#コマンド一覧)
5. [設定オプション](#設定オプション)
6. [実例](#実例)
7. [トラブルシューティング](#トラブルシューティング)
8. [FAQ](#faq)

## インストール

### 方法1: 自動インストール（推奨）

```bash
cd /ai/prj/scripter/extension
./install.sh
```

このスクリプトは以下を自動実行します:
- 依存関係のインストール
- TypeScript のコンパイル
- VSIX パッケージの作成
- VSCode への拡張機能インストール

### 方法2: 手動インストール

```bash
# 1. 依存関係をインストール
npm install

# 2. TypeScript をコンパイル
npm run compile

# 3. VSIX パッケージを作成
npm install -g @vscode/vsce
npm run package

# 4. VSCode にインストール
code --install-extension scripter-ai-1.0.0.vsix
```

### 方法3: 開発モード

VSCode で `/ai/prj/scripter/extension` を開いて F5 を押すと、拡張機能が有効な新しい VSCode ウィンドウが開きます。

## 初期設定

### ステップ1: API 認証設定

拡張機能をインストールしたら、最初に API 認証情報を設定します。

1. **コマンドパレットを開く**
   - Windows/Linux: `Ctrl+Shift+P`
   - macOS: `Cmd+Shift+P`

2. **設定コマンドを実行**
   ```
   Scripter: Configure API Settings
   ```

3. **認証情報を入力**
   - API Endpoint: `https://techsapo.com/api/v1/wall-bounce`
   - Username: あなたの API ユーザー名
   - Password: あなたの API パスワード

**セキュリティ**: パスワードは VSCode の Secret Storage に安全に保存されます。

### ステップ2: 動作確認

1. コマンドパレットで `Scripter: Generate Script` を実行
2. 言語を選択（例: Bash）
3. 要件を入力（例: "Hello World を表示するスクリプト"）
4. 生成されたスクリプトを確認

## 基本的な使い方

### スクリプト生成フロー

```
1. コマンドパレット
   ↓
2. 言語選択（Bash/Python/JavaScript/TypeScript）
   ↓
3. 要件入力（自然言語で説明）
   ↓
4. Wall-Bounce 分析（3ラウンド LLM 処理）
   ↓
5. スクリプト生成
   ↓
6. エディタに表示 + 説明を出力チャンネルに表示
```

### 言語別の生成例

#### Bash スクリプト

**入力**: "システム監視スクリプト（CPU, メモリ, ディスク）"

**生成される内容**:
- Shebang: `#!/bin/bash`
- 安全フラグ: `set -euo pipefail`
- エラーハンドリング
- 使い方メッセージ
- 実行可能な完全なスクリプト

#### Python スクリプト

**入力**: "JSON ファイルを読み込んで CSV に変換"

**生成される内容**:
- Shebang: `#!/usr/bin/env python3`
- 型ヒント
- Docstrings
- argparse による CLI
- 例外処理

#### JavaScript スクリプト

**入力**: "REST API クライアント（retry ロジック付き）"

**生成される内容**:
- ES6+ シンタックス
- async/await
- エラーハンドリング
- JSDoc コメント

#### TypeScript スクリプト

**入力**: "型安全な設定ファイル読み込みモジュール"

**生成される内容**:
- Interface/Type 定義
- 厳密な型チェック
- TSDoc コメント
- エクスポート可能なモジュール

## コマンド一覧

### すべてのコマンド

| コマンド | ショートカット | 説明 |
|---------|---------------|------|
| `Scripter: Generate Script` | カスタマイズ可 | 言語を選択してスクリプト生成 |
| `Scripter: Generate Bash Script` | カスタマイズ可 | Bash スクリプトを直接生成 |
| `Scripter: Generate Python Script` | カスタマイズ可 | Python スクリプトを直接生成 |
| `Scripter: Generate JavaScript Script` | カスタマイズ可 | JavaScript スクリプトを直接生成 |
| `Scripter: Generate TypeScript Script` | カスタマイズ可 | TypeScript スクリプトを直接生成 |
| `Scripter: Configure API Settings` | - | API 認証設定 |

### ショートカットの設定方法

1. File → Preferences → Keyboard Shortcuts (`Ctrl+K Ctrl+S`)
2. "scripter" で検索
3. 任意のコマンドをクリックして好きなキーを割り当て

**推奨ショートカット**:
- `Ctrl+Alt+S`: Generate Script
- `Ctrl+Alt+B`: Generate Bash Script
- `Ctrl+Alt+P`: Generate Python Script

## 設定オプション

### VSCode 設定

設定画面（`Ctrl+,`）で "scripter" を検索:

#### scripter.apiEndpoint
- **型**: string
- **デフォルト**: `https://techsapo.com/api/v1/wall-bounce`
- **説明**: Wall-Bounce API のエンドポイント URL

#### scripter.apiUsername
- **型**: string
- **デフォルト**: `""`
- **説明**: API 認証ユーザー名

#### scripter.defaultLanguage
- **型**: enum (`bash` | `python` | `javascript` | `typescript`)
- **デフォルト**: `bash`
- **説明**: デフォルトのスクリプト言語

#### scripter.makeExecutable
- **型**: boolean
- **デフォルト**: `true`
- **説明**: 生成されたスクリプトを実行可能にする（bash/python のみ）

#### scripter.addShebang
- **型**: boolean
- **デフォルト**: `true`
- **説明**: Shebang 行を自動追加

#### scripter.verboseOutput
- **型**: boolean
- **デフォルト**: `false`
- **説明**: LLM の推論プロセスを表示

### settings.json での設定例

```json
{
  "scripter.defaultLanguage": "python",
  "scripter.verboseOutput": true,
  "scripter.makeExecutable": true
}
```

## 実例

### 例1: バックアップスクリプト

**コマンド**: `Scripter: Generate Bash Script`

**入力**:
```
指定されたディレクトリをタイムスタンプ付きで tar.gz にバックアップする。
古いバックアップは7日後に自動削除。
```

**生成結果**:
```bash
#!/bin/bash
set -euo pipefail

# Backup script with automatic cleanup
BACKUP_DIR="${1:?Usage: $0 <directory>}"
BACKUP_DEST="/backups"
RETENTION_DAYS=7

# Create timestamped backup
timestamp=$(date +%Y%m%d_%H%M%S)
tar czf "$BACKUP_DEST/backup_$timestamp.tar.gz" "$BACKUP_DIR"

# Cleanup old backups
find "$BACKUP_DEST" -name "backup_*.tar.gz" -mtime +$RETENTION_DAYS -delete

echo "Backup completed: backup_$timestamp.tar.gz"
```

### 例2: API テストスクリプト

**コマンド**: `Scripter: Generate Python Script`

**入力**:
```
REST API をテストする Python スクリプト。
複数のエンドポイントに対してリクエストを送信し、
レスポンスを検証してレポート出力。
```

**生成結果**:
```python
#!/usr/bin/env python3
import requests
import json
from typing import Dict, List

def test_endpoint(url: str, method: str = 'GET') -> Dict:
    """Test a single API endpoint"""
    try:
        response = requests.request(method, url, timeout=10)
        return {
            'url': url,
            'status': response.status_code,
            'success': response.ok,
            'time': response.elapsed.total_seconds()
        }
    except Exception as e:
        return {
            'url': url,
            'error': str(e),
            'success': False
        }

# ... (続く)
```

### 例3: データ処理パイプライン

**コマンド**: `Scripter: Generate TypeScript Script`

**入力**:
```
CSV ファイルを読み込み、データをフィルタリング・変換して
JSON で出力する TypeScript スクリプト。
型安全性を重視。
```

**生成結果**:
```typescript
import * as fs from 'fs';
import * as csv from 'csv-parser';

interface DataRow {
  id: number;
  name: string;
  value: number;
}

interface ProcessedData {
  id: number;
  name: string;
  normalized: number;
}

async function processCsv(inputPath: string): Promise<ProcessedData[]> {
  // ... (続く)
}
```

## トラブルシューティング

### 問題1: 認証エラー (401)

**症状**: "API Error: 401 - Unauthorized"

**解決方法**:
1. `Scripter: Configure API Settings` を再実行
2. ユーザー名とパスワードを確認
3. パスワードをコピペする場合は余分なスペースに注意

### 問題2: ネットワークタイムアウト

**症状**: "Network Error: Unable to reach Wall-Bounce API"

**解決方法**:
1. インターネット接続を確認
2. ファイアウォール設定を確認（techsapo.com への HTTPS アクセス）
3. プロキシ環境の場合は VSCode のプロキシ設定を確認

### 問題3: 空のスクリプトが生成される

**症状**: 生成されたスクリプトが空または不完全

**解決方法**:
1. より具体的な要件を入力（最低10文字以上）
2. 入力/出力の例を含める
3. `scripter.verboseOutput` を `true` にして LLM の推論を確認

### 問題4: コマンドが表示されない

**症状**: コマンドパレットに Scripter のコマンドが表示されない

**解決方法**:
1. VSCode を再起動
2. `Developer: Reload Window` を実行
3. 拡張機能ビューで Scripter AI が有効か確認
4. 出力チャンネルで "Scripter AI" を選択してエラーログを確認

### 問題5: 拡張機能が認識されない

**解決方法**:
```bash
# アンインストールして再インストール
code --uninstall-extension scripter-ai
cd /ai/prj/scripter/extension
./install.sh
```

## FAQ

### Q1: オフラインで使用できますか？

A: いいえ。Scripter AI は Wall-Bounce API に接続してスクリプトを生成するため、インターネット接続が必要です。

### Q2: 生成されたスクリプトは商用利用可能ですか？

A: はい。生成されたスクリプトは自由に使用・修正・配布できます。ただし、API の利用規約に従ってください。

### Q3: どの言語に対応していますか？

A: 現在は以下の4言語に対応しています:
- Bash
- Python
- JavaScript
- TypeScript

### Q4: スクリプトの品質はどのくらいですか？

A: Wall-Bounce は3つの LLM（GPT-5 Codex, Claude Sonnet 4, Gemini 2.5 Pro）を使用した多段階分析により、高品質なスクリプトを生成します。ただし、必ず内容を確認してから使用してください。

### Q5: API の料金はかかりますか？

A: Wall-Bounce API の料金については、TechSapo サポートにお問い合わせください。

### Q6: カスタムプロンプトは使用できますか？

A: 現在のバージョンではプロンプトは自動生成されます。将来のバージョンでカスタムプロンプト機能を追加予定です。

### Q7: 複数ファイルのプロジェクトは生成できますか？

A: 現在は単一スクリプトのみ対応しています。複数ファイルプロジェクトは将来のバージョンで対応予定です。

### Q8: 生成されたスクリプトをテストできますか？

A: 拡張機能自体にテスト機能はありませんが、生成されたスクリプトは標準的な形式なので、通常のテストフレームワークでテスト可能です。

## 次のステップ

- [README.md](README.md) - 基本的な使い方
- [INSTALLATION.md](INSTALLATION.md) - インストール手順
- [CHANGELOG.md](CHANGELOG.md) - 変更履歴
- [TechSapo Documentation](https://techsapo.com/docs) - Wall-Bounce の詳細

## サポート

問題が解決しない場合:
- GitHub Issues: https://github.com/techsapo/scripter/issues
- Email: support@techsapo.com

---

**Powered by TechSapo Wall-Bounce Technology** 🎯
