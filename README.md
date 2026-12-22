# DS Study（アプリ本体）

データサイエンティスト検定（リテラシーレベル）の個人用学習アプリです。ブラウザで動き、ホーム画面に追加してアプリとして使えます（PWA）。

- このリポジトリには **画面とプログラムだけ** を置きます（公開）。
- 教材データと学習記録は、非公開リポジトリ `ds-study-data` に置きます。初回起動時にGitHubのトークンを入力して接続します。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` / `style.css` / `app.js` | アプリ本体 |
| `sw.js` | オフライン用（アプリを端末に保存する仕組み） |
| `manifest.webmanifest` / `icons/` | ホーム画面に追加したときの名前とアイコン |
| `tools/check.mjs` | 教材の書き間違いを調べるスクリプト（`node tools/check.mjs ../ds-study-data`） |
| `tests/` | 自動テスト（`sh tests/all.sh`。Playwrightが必要）。`fixture.mjs` が作る仮の教材で動きを確かめ、`content.js` が本物の教材を全件開いて確かめる |
| `tools/build-offline.mjs` | スタンドアロン版（1ファイルのHTML）をPCで作るスクリプト |

## スタンドアロン版をPCで作る

```
node tools/build-offline.mjs ../ds-study-data
```

`../ds-study-data/dist/DS-Study-offline.html` ができます。アプリの「設定」からも作れます。

## 変更するときの手順

1. 直したら `sh tests/all.sh` を動かし、すべて `ALL OK` になることを確かめる。
2. `app.js` の `APP_VERSION` と `sw.js` の `CACHE` の番号を上げる。
3. mainブランチに送ると、1〜2分でGitHub Pagesに反映される。

## 数式と表の書き方（教材の文の中）

- 数式は `$` で囲みます。例：`$\\frac{a}{b}$`、`$x_i^2$`、`$\\sqrt{x}$`、`$\\bar{x}$`、`$\\sum_{i=1}^{n}x_i$`、`$\\mat{1,2;3,4}$`（行列。`,` で列、`;` で行）
- JSONの中では `\\` を2つ重ねて書きます（上の例は重ねた形です）。
- 表は、行の始めと終わりを `|` にします。1行目が見出しです。例：`\n|月|売上|\n|4月|60万円|`
- 書き間違いは `tools/check.mjs` が見つけます。

## 模擬試験

問題が100問そろうと表示されます。章ごとの出題数（`app.js` の `MKA`）は、公式の配分が公表されていないため、仮の値です。合格の目安（`PASS`）は正答率80%です。
