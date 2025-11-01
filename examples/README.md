# Scripter Examples

このディレクトリには、Scripterを使用して生成したサンプルスクリプトを配置します。

## 使い方

### 例1: システム監視スクリプト（Bash）

```bash
cd /ai/prj/scripter
npm run build

./dist/cli.js generate \
  --language bash \
  --description "CPU、メモリ、ディスク使用率を監視し、閾値を超えたらアラートを送信する" \
  --output examples/monitor-system.sh \
  --executable \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

### 例2: ログローテーション（Bash）

```bash
./dist/cli.js generate \
  -l bash \
  -d "指定したディレクトリ内のログファイルを7日以上古いものは圧縮し、30日以上古いものは削除する" \
  -o examples/rotate-logs.sh \
  -x \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

### 例3: CSVからJSON変換（Python）

```bash
./dist/cli.js generate \
  -l python \
  -d "CSVファイルを読み込み、各行をJSONオブジェクトに変換してファイルに出力する" \
  -o examples/csv-to-json.py \
  -x \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

### 例4: データベースバックアップ（Python）

```bash
./dist/cli.js generate \
  -l python \
  -d "PostgreSQLデータベースのバックアップを取得し、日付付きファイル名で保存する。古いバックアップは自動削除" \
  -o examples/backup-database.py \
  -x \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

### 例5: REST APIクライアント（TypeScript）

```bash
./dist/cli.js generate \
  -l typescript \
  -d "REST APIのGET、POST、PUT、DELETEメソッドを実装した汎用クライアントクラス" \
  -o examples/api-client.ts \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

### 例6: ファイル同期スクリプト（Bash）

```bash
./dist/cli.js generate \
  -l bash \
  -d "rsyncを使用してローカルディレクトリをリモートサーバーに同期。エラー時はリトライ" \
  -o examples/sync-files.sh \
  -x \
  --username YOUR_USERNAME \
  --password YOUR_PASSWORD
```

## インタラクティブモード

対話的にスクリプトを生成する場合:

```bash
npm run dev
# または
./dist/cli.js generate
```

画面の指示に従って以下を入力:
1. スクリプト言語を選択
2. スクリプトの説明を入力
3. 複雑度を選択
4. 追加のコンテキスト（任意）

## 生成されたスクリプトの使用

### Bashスクリプト

```bash
# 実行権限を付与（-xオプションを使わなかった場合）
chmod +x examples/monitor-system.sh

# 実行
./examples/monitor-system.sh
```

### Pythonスクリプト

```bash
# 実行権限を付与（-xオプションを使わなかった場合）
chmod +x examples/csv-to-json.py

# 実行
./examples/csv-to-json.py input.csv output.json

# または
python3 examples/csv-to-json.py input.csv output.json
```

### TypeScript

```bash
# TypeScriptをコンパイル
npx tsc examples/api-client.ts

# 実行
node examples/api-client.js
```

## ヒント

- `--verbose` オプションで生成過程の詳細を確認
- `--executable` オプションで自動的に実行権限を付与
- 複雑なスクリプトは `complexity` を "complex" に設定
- `context` オプションで追加の要件や制約を指定

## トラブルシューティング

### 認証エラー

```bash
# ヘルスチェックで接続を確認
./dist/cli.js health

# 認証情報を環境変数で設定
export SCRIPTER_API_USERNAME=your_username
export SCRIPTER_API_PASSWORD=your_password
```

### 生成されたスクリプトが動作しない

1. 依存関係を確認（`Dependencies` セクション）
2. 実行権限を確認（`chmod +x`）
3. スクリプト内のパスやパラメータを環境に合わせて修正
