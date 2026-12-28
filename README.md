## セットアップ手順

1. https://console.cloud.google.com にアクセス
2. 新規プロジェクトを作成
3. 「APIとサービス」→「ライブラリ」→「Maps JavaScript API」を有効化
4. 「APIとサービス」→「認証情報」→「APIキーを作成」
5. 作成したAPIキーをコピー
6. config.js を開き、"YOUR_API_KEY_HERE" を貼り付けて保存
7. index.html をChromeで開く

## APIキーの制限設定（推奨）
- 「HTTPリファラー」制限を設定
- 許可するリファラー: file:///* （ローカルファイルで使う場合）
  または自分のドメイン（例: https://yourdomain.github.io/*）

## 無料利用枠について
- Google Mapsは月$200のクレジットが無料で付与されます
- 個人利用（非公開）であれば実質無料で使えます
- Google Cloud Consoleで使用量を確認できます
