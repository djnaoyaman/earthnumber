# 検索と共有画像の運用

2026年12月15日。Earth Numberの展示を、検索結果や共有されたリンクから直接見られるようにするための保守手順です。

## 正規URLと展示の入口

- トップの正規URLは `https://djnaoyaman.github.io/earthnumber/`。`index.html` でアクセスした場合も同じcanonicalを使います。
- `catalog-data.js` の展示番号と既存の `href` は引き継ぎます。第209～216展示の解説と原典は `data/readings-209.json` で管理します。最初の34展示は `page` に個別ページを持ちます。正規URLを作るときは `page` を優先し、`href` を使う場合はページ内のアンカーを除きます。通常の画面内移動で既存のアンカーを使うことはできます。
- 従来の `index.html#distance` など31個のアンカーと、`discoveries.html` の3個のアンカーも使えます。ページ内の位置指定と、検索用の正規URLを混同しません。
- 検索・授業表示などのクエリ付きURLは、元ページのcanonicalに統一します。検索対象のページをrobots.txtで隠して重複を解消する方法は使いません。
- 各展示の本文、前提、単位、出典、関連展示へのリンクは静的HTMLにも残します。閲覧者に見えない検索専用の文章は追加しません。

## 更新する場所

展示の内容を更新したら、タイトル・説明・共有画像・構造化データを同じ内容にそろえます。検索用の原稿は `data/search-001.json` と `data/search-105.json`、分野の説明は `data/fields.json` にあります。メタデータは `scripts/build-seo.cjs` で生成し、ページごとの手作業で差を増やさないようにします。

| 対象 | 方針 |
|---|---|
| タイトルと説明 | 展示の問いと内容を簡潔に伝えます。同じ文章を全ページに使いません。未確認の数値や対象年は補いません。 |
| 共有画像 | `assets/og/001.png` から `216.png` が展示に対応します。トップ、一覧、作者、分野別入口にも固有の画像を使います。生成画像は1200×630 pxのPNGです。 |
| OGP・X用メタデータ | タイトル、説明、画像、画像の代替文をHTMLのheadに出力します。画像URLは公開先の絶対HTTPS URLにします。寸法・形式は実際のファイルと一致させます。 |
| 構造化データ | ページ、学習用展示、作者、パンくずなど、本文に存在する内容を記述します。評価や公開日を作りません。 |
| sitemap.xml | 検索対象の正規URLだけを掲載します。404や会場表示を含めません。lastmodは実質的に内容を変更した日とし、生成しただけで全件を今日の日付にしません。 |

`data/seo-state.json` は本文・メタデータ・共有画像の内容から計算したハッシュと更新日を保持します。検索のために日付だけを新しくしたり、このファイルを手作業で書き換えたりしません。

画像を更新した直後はSNS側に旧画像のキャッシュが残ることがあります。必要に応じて画像URLの版を更新し、関連するメタデータと検査をそろえます。画像の色や数値を変える場合も、作品の青 `#0033AD` と、数字・単位・図の関係を引き継ぎます。

## 公開前の確認

プロジェクトのルートで実行します。生成処理は既存の本文と台帳を入力にするため、本文の更新を先に済ませます。

```sh
node scripts/build-discovery.cjs
node scripts/build-exhibits.cjs
node scripts/build-seo.cjs
node scripts/build-discovery.cjs --check
node scripts/build-exhibits.cjs --check
node scripts/build-seo.cjs --check
node tests/seo.cjs
```

共有画像を作り直す場合は、Playwright、Chromium、sharp、日本語フォントを使える環境で先に実行します。通常の公開にこれらの依存関係は必要ありません。番号を省略すると全画像を再生成します。

```sh
CHROME_PATH=/path/to/chromium node scripts/render-og.cjs 001 033
```

公開日の判定を固定して再確認する場合は、次の形を使います。

```sh
SEO_AS_OF=2026-12-15 node tests/seo.cjs
```

検査はNode.jsの標準機能だけで動きます。正規URL、タイトル・説明の重複、OGP画像の実ファイルと寸法、JSON-LD、パンくず、216展示の個別URL、8分野の入口、sitemapの過不足、旧アンカー、ローカルのリンク・画像・CSS参照を確認します。JavaScript内のテンプレート文字列をHTMLリンクとして数えません。

機械検査の合格は、SNSでの表示やGoogleへの登録を意味しません。公開後は、トップ、変更した展示、共有画像、sitemapの代表URLを確認します。Search Consoleを利用できる場合はsitemapと代表ページのURL検査で取得状況を確認し、その後の表示回数・クリック数を見ます。外部資料の科学的な妥当性、スマートフォンでの操作、実利用者のCore Web Vitalsは別の確認項目です。

## GitHub Pagesでの注意点

`/earthnumber/robots.txt` はホスト全体のクローラー設定にはなりません。有効な配置先は `https://djnaoyaman.github.io/robots.txt` です。2026年12月15日の確認では、ホスト側リポジトリのrobots.txtにEarth Numberのsitemapが記載済みです。今後ホスト側の設定を扱うときも、ほかの作品の既存ルールを保ちます。

Googleの検索結果に表示されるサイト名はドメイン・サブドメイン単位の機能です。`/earthnumber/` に `WebSite` の情報や `og:site_name` を置いても、Googleに独立したサイト名の表示を保証することはできません。タイトルやOGPにはEarth Numberの名称を一貫して使います。

検索順位、インデックス登録、リッチリザルト、SNS側の切り抜き方は各サービスが決めます。meta keywordsやllms.txtを増やすことより、読み取れる本文、出典、関連する図、移動しやすいリンクを優先します。

## 仕様の根拠

- [Googleのcanonical指定](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [GoogleのJavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [sitemapとlastmod](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [robots.txtの配置](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
- [構造化データの一般ガイドライン](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [パンくずの構造化データ](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Schema.orgのLearningResource](https://schema.org/LearningResource)
- [Open Graph protocol](https://ogp.me/)
- [大きな画像プレビューを含むrobotsメタタグ](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google検索のサイト名](https://developers.google.com/search/docs/appearance/site-names)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Googleの生成AI検索ガイド](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Open Graph仕様自体は1200×630 pxを必須としていません。この寸法は今回の共通画像設計です。Xの旧Cards資料は確認時点で開発者トップへ転送されていたため、キャッシュ期間や厳密な表示寸法を現行公式仕様として断定しません。
