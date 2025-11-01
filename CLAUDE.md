# CLAUDE.md

Scripter プロジェクト - Claude Code利用ガイド

## 🎯 プロジェクト概要

**Scripter** は、TechSapoのWall-Bounce技術を活用したAI駆動のスクリプト自動生成ツールです。

### 主要機能
- 🤖 複数LLMによるWall-Bounce分析でスクリプト生成
- 🌍 Bash、Python、JavaScript、TypeScript対応
- 📝 詳細な説明・使用方法・依存関係を自動生成
- 🎨 インタラクティブCLIとコマンドラインモード
- ⚡ 言語ごとのベストプラクティス自動適用

## 🏗️ アーキテクチャ

```
scripter/
├── src/
│   ├── cli.ts                    # CLIインターフェース（Commander.js）
│   ├── index.ts                  # プログラマティック使用のエクスポート
│   ├── generators/
│   │   └── script-generator.ts  # コア生成ロジック
│   ├── wall-bounce/
│   │   └── client.ts            # TechSapo Wall-Bounce APIクライアント
│   ├── types/
│   │   └── index.ts             # TypeScript型定義
│   └── utils/                   # ユーティリティ（今後追加）
├── dist/                         # ビルド出力
├── examples/                     # サンプルスクリプト
└── tests/                       # テスト（今後追加）
```

## 🚀 クイックスタート

```bash
# プロジェクトセットアップ
cd /ai/prj/scripter
npm install
npm run build

# インタラクティブモード
npm run dev

# コマンドラインモード
./dist/cli.js generate \
  --language bash \
  --description "システム監視スクリプト" \
  --output monitor.sh \
  --executable \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

## 🛠️ 開発ガイド

### コマンド
```bash
npm run build           # TypeScriptコンパイル
npm run dev            # 開発モード（ts-node）
npm test               # テスト実行（未実装）
npm run lint           # ESLint実行
```

### Wall-Bounce API統合

**エンドポイント**: `https://techsapo.com/api/v1/wall-bounce/analyze`

**認証**: BASIC認証（Nginx経由）

**リクエスト例**:
```json
{
  "query": "Generate a bash script that monitors CPU usage",
  "mode": "parallel",
  "depth": 3,
  "includeThinking": true
}
```

**レスポンス処理**:
- `src/wall-bounce/client.ts` の `parseWallBounceResult()` でパース
- Markdown code blocksからスクリプト抽出
- 説明・使用方法・依存関係を自動抽出

### スクリプト生成フロー

1. **要件収集** (`cli.ts`): ユーザー入力または対話型プロンプト
2. **プロンプト構築** (`script-generator.ts`): 言語別の詳細要件を追加
3. **Wall-Bounce送信** (`wall-bounce/client.ts`): API呼び出し
4. **結果パース**: レスポンスからスクリプト・説明・依存関係を抽出
5. **後処理**: Shebang追加、安全性フラグ（Bash `set -euo pipefail`）
6. **出力**: ファイル保存 + 実行権限付与

## 📝 コーディング規約

### TypeScript設定
- **target**: ES2022
- **module**: commonjs
- **strict**: false（techdevプロジェクトと統一）
- 型定義は `src/types/index.ts` に集約

### ファイル構成
- 1ファイル最大500行目安
- 関数は単一責任原則
- 言語別の処理は `switch` または `Record<Language, ...>` で分岐

### 命名規則
- クラス: PascalCase（`ScriptGenerator`）
- 関数・変数: camelCase（`generateScript`）
- 定数: UPPER_SNAKE_CASE（`DEFAULT_TIMEOUT`）
- 型: PascalCase + Suffix（`ScriptRequirements`）

## 🔍 主要コンポーネント

### `src/cli.ts`
- **役割**: CLIインターフェース（Commander.js + Inquirer.js）
- **コマンド**:
  - `generate`: スクリプト生成（対話型/コマンドライン）
  - `health`: Wall-Bounce API接続チェック

### `src/generators/script-generator.ts`
- **役割**: スクリプト生成のオーケストレーション
- **主要メソッド**:
  - `generate()`: 生成フロー全体を管理
  - `buildPrompt()`: 言語別プロンプト構築
  - `postProcess()`: Shebang/安全性フラグ追加
  - `saveScript()`: ファイル保存 + chmod

### `src/wall-bounce/client.ts`
- **役割**: TechSapo Wall-Bounce APIクライアント
- **主要メソッド**:
  - `generateScript()`: APIリクエスト送信
  - `parseWallBounceResult()`: レスポンスパース
  - `healthCheck()`: API疎通確認

### `src/types/index.ts`
- **役割**: 全型定義の集約
- **主要型**:
  - `ScriptRequirements`: ユーザー要件
  - `WallBounceResponse`: API応答
  - `GenerationOptions`: 生成オプション

## 🎨 使用例

### 例1: システム監視（Bash）
```bash
./dist/cli.js gen -l bash \
  -d "CPU/メモリ/ディスク使用率を監視し、閾値超過時にアラート" \
  -o examples/monitor.sh -x \
  --username admin --password secret
```

### 例2: データ変換（Python）
```bash
./dist/cli.js gen -l python \
  -d "CSVファイルをJSON形式に変換" \
  -o examples/csv2json.py -x -v
```

### 例3: APIクライアント（TypeScript）
```bash
./dist/cli.js gen -l typescript \
  -d "REST APIのCRUD操作を実装した汎用クライアント" \
  -o examples/api-client.ts
```

## 🔒 認証とセキュリティ

### BASIC認証
- Wall-Bounce APIはNginxでBASIC認証保護
- `--username` / `--password` または環境変数で指定
- `axios.defaults.auth` で自動送信

### 環境変数
```bash
export SCRIPTER_API_USERNAME=your_username
export SCRIPTER_API_PASSWORD=your_password
export SCRIPTER_API_ENDPOINT=https://techsapo.com/api/v1/wall-bounce
```

## 📊 言語別ベストプラクティス

### Bash
- Shebang: `#!/bin/bash`
- 安全性: `set -euo pipefail`
- 関数ドキュメント
- 終了コード管理

### Python
- Shebang: `#!/usr/bin/env python3`
- 型ヒント必須
- PEP 8準拠
- argparse使用
- `if __name__ == "__main__"` ガード

### JavaScript/TypeScript
- ES6+構文
- JSDocコメント
- async/await
- 適切なエラーハンドリング

## 🧪 テスト戦略（今後実装）

### ユニットテスト
- `script-generator.ts`: プロンプト構築、後処理ロジック
- `client.ts`: レスポンスパースロジック（モック使用）

### 統合テスト
- Wall-Bounce API疎通テスト（本番環境）
- 生成スクリプトの構文チェック（`bash -n`, `python -m py_compile`）

## 🐛 トラブルシューティング

### 問題: Wall-Bounce API接続エラー
```bash
# ヘルスチェック
./dist/cli.js health

# 認証確認
curl -u username:password https://techsapo.com/api/v1/wall-bounce/
```

### 問題: 生成スクリプトが動作しない
- 依存関係を確認（`Dependencies` セクション）
- 実行権限確認（`-x` オプション使用したか）
- スクリプト内パスを環境に合わせて修正

### 問題: ビルドエラー
```bash
# 依存関係再インストール
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🔗 関連プロジェクト

- **TechSapo** (`/ai/prj/techdev`): Wall-Bounce分析プラットフォーム本体
- **Wall-Bounce Monitor**: リアルタイム分析可視化UI

## 📈 今後の拡張

1. **テスト追加**: Jest + Mocks
2. **言語追加**: Go、Rust、Ruby
3. **テンプレート**: よくあるパターンのテンプレート化
4. **バージョン管理**: 生成スクリプトの履歴管理
5. **統計**: 生成回数・成功率・コンセンサススコア集計

---

**Powered by TechSapo Wall-Bounce Technology** 🎯
