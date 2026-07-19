# Lily Movie

友達どうしで毎月のビデオレターを共有するサイトです。
Angular 18(スタンドアロンコンポーネント構成)で作られています。

公開URL: https://sakkuraikmnuksbrd-rgb.github.io/lily-movie/

## 画面構成

| パス | 内容 |
| --- | --- |
| `/` | 旧デザイン(従来の画面)。右上の「✨ 新デザインで見る」ボタンから新デザインへ遷移できます |
| `/#/new` | 新デザイン。全画面ヒーロー+ダークトーンのカードグリッド。右上から旧デザインへ戻れます |

GitHub Pages でリロードしても404にならないよう、ハッシュルーティング(`withHashLocation`)を使用しています。

## 主なディレクトリ

```
src/app/
├── legacy-home/   # 旧デザインの画面
├── modern-home/   # 新デザインの画面
├── top-images/    # 旧デザイン用スライドショー
├── movie-card/    # 旧デザイン用動画カード(Angular Material)
└── movie-data.ts  # 動画リスト・スライド写真の共通データ
```

## 月次動画の追加手順

1. `src/assets/images/` にサムネイル、`src/assets/videos/` に動画ファイルを追加
2. `src/app/movie-data.ts` の `MOVIE_INFORMATION_LIST` に1件追加

このファイルは新旧両方の画面から参照されるため、1箇所の編集で両画面に反映されます。

## 開発

Node.js のバージョンは `mise.toml` で管理しています(mise 利用時は `mise install`)。

```bash
npm install
npm start          # http://localhost:4200/ で開発サーバー起動
npm run build      # 本番ビルド(dist/lily-movie-hp に出力)
```

## デプロイ(GitHub Pages)

```bash
npx ng deploy --base-href=/lily-movie/
```

[angular-cli-ghpages](https://github.com/angular-schule/angular-cli-ghpages) がビルドして `gh-pages` ブランチへ公開します。

> git の HTTPS 通信が「SSL certificate problem」で失敗する環境では、
> `git config --global http.sslBackend schannel` を一度実行して
> Windows の証明書ストアを使うようにすると解消します。
