# javux

javux は、UUID と IDに対する guid score が私たちのスクリプトで何度もうまくいかなかったために作られました。

UUID と ID向けの guid score チェック(TypeScript、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## セットアップ

```sh
npm install github:tahuq/xazud
```

依存パッケージはなく、Node 20 以降が必要です。

## クイックスタート

```sh
npx javux sample.uuid
```

コードから呼び出す場合:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

何も見つからなければ 0、チェックが失敗すれば 1、入力を読めなければ 2 を返します。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--apply` | 修正を新しいファイルに書き出す |
| `--json` | 指摘を JSON 配列で出力する |
| `--first N` | 最初の N 件の識別子だけをチェックする |

## 問題の背景

このプロジェクトはエッジケースが軸です。例 1: 16 進表記の大文字と小文字は、同じ UUID を表します。例 2: Microsoft の一部の形式では、UUID のバイト順が異なります。

## チェック項目

- UUID バージョン 7 は時刻順で、バージョン 4 はランダムです。
- UUID を波括弧付きや、ハイフンなしで保存するシステムもあります。
- ULID は Crockford base32 を使い、辞書順に並べると時刻順になります。
- nil UUID(すべてゼロ)は、検証をすり抜けがちです。

## よくある質問

**CI で使えますか?**
はい。終了ステータスに加えて、必要に応じて JSON も使えます。

**UUID と IDを書き換えますか?**
いいえ、決して触れません。修正を指定した場合も、結果は新しいファイルに書き出されます。

**大きな入力は扱えますか?**
識別子を少しずつ読み込むので、メモリ使用量は低いままです。


## 問題の報告

問題が分かる最小の識別子を添えて、Issue を作成してください。

## リファレンス

16 進表記の大文字と小文字は、同じ UUID を表します。Microsoft の一部の形式では、UUID のバイト順が異なります。UUID バージョン 7 は時刻順で、バージョン 4 はランダムです。UUID を波括弧付きや、ハイフンなしで保存するシステムもあります。ULID は Crockford base32 を使い、辞書順に並べると時刻順になります。nil UUID(すべてゼロ)は、検証をすり抜けがちです。

## 実行例

```
[WARN] javux identifier=1 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] javux identifier=2 byte order of UUIDs differs in some Microsoft formats
[WARN] javux identifier=3 UUID version 7 is time-ordered, version 4 is random
[OK] javux identifier=4 some systems store UUIDs with braces or without hyphens
[OK] javux identifier=5 ULIDs use Crockford base32 and sort lexically by time
```

## テストの方法

各チェックを小さな入力で実行し、結果をゴールデンファイルと比較します。リグレッションが出たら、新しいゴールデンファイルを追加します。

## 設計原則

結果の順序は安定しています。既定では厳格に失敗し、オプションで緩めます。すべての設定はコマンドラインオプションで行います。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## 対象範囲

javux が扱うのは、UUID と IDの guid score だけです。形式の変換などそれ以外は他のツールに任せ、出力を小さく保ちます。

## 開発状況

まだ若いプロジェクトですが、日々使われています。各リリースのノートはリリースページに載せ、変更履歴ファイルにも同じ内容を記載しています。
