# Earth Numberのアクセス解析

2026年12月28日更新。MINA共通の計測先を使い、サイトは `site_id=earthnumber` で識別します。

ページ末尾の「アクセス解析の設定」から許可した場合に限り、Google タグ マネージャーを読み込みます。初期状態はオフです。許可の変更はいつでも可能です。拒否時は送信を止め、再許可が次の表示から有効になる場合は画面に明示します。端末のトラッキング拒否や内部作業用の除外設定を優先します。

| イベント | 条件 | 固有の項目 |
|---|---|---|
| page_view | 登録済みの公開ページでの初回表示または初回許可時に1回 | なし |
| select_content | 対応する展示リンクを選んだとき | content_type=exhibit、item_id |
| content_filter | 展示一覧で学習段階や分野を変更、または分類をリセットしたとき | filter_type、filter_value |
| art_interaction | 計測に対応する展示を操作したとき。許可後、1ページ表示で展示ごとに初回のみ | item_id、control_type |
| share | システム共有が正常終了したとき、または共有用URLをクリップボードにコピーできたとき | method=native / copy_link |

再描画、戻る操作、同じ分類の選び直し、検索語、自由入力、数値、URLのクエリやハッシュ、参照元は独自イベントに含めません。展示の操作は学習完了を意味しません。共有先への到達も判定しません。

## 更新と検査

- 公開ページでは `mina-measure.js` を1回だけ読み込み、フッターの後に `data-mina-consent` の設定欄を置きます。404とサイネージは対象外です。
- ページ追加時は `mina-measure.js` の公開パス一覧を更新してください。操作の追加時は `interaction-events.js` とローダー側の両方の許可リストを確認してください。
- `node tests/seo.cjs` は `node tests/mina-measure.cjs` を含みます。ローカルの疑似環境で送信条件を確認します。Googleへの実送信や管理画面での受信確認は行いません。

## 個別展示の操作条件

- 展示44 `daylight`：季節・緯度プリセット、または緯度スライダーの実操作で初回のみ `art_interaction`。緯度値・入力値は送らない。

- 展示45 `irradiance`：地軸の傾き・緯度プリセット、または緯度スライダーの実操作で初回のみ `art_interaction`。緯度値・入力値は送らない。

- 展示46 `precession`：年数ボタンまたはスライダーの初回実操作だけを `art_interaction` として記録。選択年数は送信しない。

- 展示47 `surface-area`：比較窓の拡大率ボタンを本人が操作したとき、初回のみ `art_interaction`。倍率の値は送信しない。

- 展示48 `land-ocean-area`：並べ方のボタンで表示を変更したとき、初回のみ `art_interaction`。並べ方の値は送信しない。

- 展示49 `earth-flattening`：差の倍率を実際に切り替えたとき、初回のみ `art_interaction`。倍率の値は送信しない。

- 展示50 `geoid-height`：地点または表示倍率を実際に切り替えたとき、初回のみ `art_interaction`。地点や倍率の値は送信しない。

- 展示51 `earth-escape`：軌道を実際に切り替えたとき、初回のみ `art_interaction`。速さや方向の値は送信しない。

- 展示52 `normal-gravity`：緯度または高さを変更したとき、初回のみ `art_interaction`。値や位置情報は送信しない。
