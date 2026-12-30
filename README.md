# pedir

このリポジトリには、チェックサムとダイジェストに対する fnv1a map を予測しやすくする、依存パッケージのない TypeScript 製ヘルパー pedir が入っています。

pedir: fnv1a map のための小型のハッシュユーティリティ(TypeScript)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## 使い方

```sh
npx pedir input.hash
```

コードから呼び出す場合:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

終了ステータスは、すべてのダイジェストが通れば 0、確認が必要なものがあれば 1、入力が不正であれば 2 になります。

## このツールがある理由

ここで起きるバグの大半は、2 つの細かな点が原因です。1 つ目は次のことです。base64 と base64url は、2 つの文字とパディングが異なります。2 つ目は次のことです。同じファイルでも、Windows のテキストモードでハッシュすると結果が異なることがあります。

## インストール

```sh
npm install github:tahuq/xazud
```

実行時に必要な依存パッケージはありません。Node 20 以降で動作確認を行っています。

## 対応しているエッジケースの一覧

- 切り詰めたダイジェストは画面表示でよく使われますが、強度は下がります。
- SRI 文字列は先頭にアルゴリズム名が付きますが、通常のダイジェストにはありません。
- 改行コードを変換すると、テキストファイルのハッシュが変わります。

## オプション

| フラグ | 動作 |
|---|---|
| `--report json` | 指摘を 1 行に 1 つの JSON オブジェクトとして出力します |
| `--max N` | N 件のダイジェストで停止します |
| `--fix` | 修正済みのコピーを入力の隣に書き出します |
| `--quiet` | 何も出力せず、終了コードだけを設定します |

## 現在の制限事項

ロケール固有の形式は検出しますが、別の形式への変換まではしません。

## FAQ

**CI で実行できますか?**
はい。終了コードが取り決めになっており、`--report json` を使えば機械で読める詳細も得られます。

**なぜもっと大きなライブラリを使わないのですか?**
すでにそのライブラリに依存しているなら、そちらを使って構いません。このツールは、単一ファイルのほうが監査しやすい、スクリプトや CI ジョブのためのものです。

**チェックサムとダイジェストを書き換えますか?**
`--fix` を指定したときだけです。その場合も新しいファイルを書き出し、入力をその場で書き換えることはありません。

**出力は安定していますか?**
はい。指摘は並べ替えて出力するので、同じ入力に対して何度実行しても、まったく同一の出力になります。


## コントリビュートの方法

このツールの存在意義はエッジケースにあるので、誤動作した入力をそのまま添えてください。

## 背景となる事情

base64 と base64url は、2 つの文字とパディングが異なります。同じファイルでも、Windows のテキストモードでハッシュすると結果が異なることがあります。切り詰めたダイジェストは画面表示でよく使われますが、強度は下がります。SRI 文字列は先頭にアルゴリズム名が付きますが、通常のダイジェストにはありません。改行コードを変換すると、テキストファイルのハッシュが変わります。同じ値の 16 進ダイジェストが、大文字だったり小文字だったりすることがあります。

## レポート例

```
pedir: digest 1: warn - base64 and base64url encodings differ in two characters and 
pedir: digest 2: ok - the same file hashed in text mode on Windows can differ
pedir: digest 3: fix - truncated digests are common in UIs but weaker
pedir: digest 4: ok - SRI strings prefix the algorithm name, which plain digests l
pedir: digest 5: fix - line-ending conversion changes the hash of a text file
pedir: digest 6: ok - hex digests may be upper or lower case for the same value
```

## テストの進め方

テストスイートは、上に挙げた各エッジケースを index.ts のエントリポイントに通し、レポートを保存済みの期待値とバイト単位で比較します。バグを修正するたびに、フィクスチャと期待レポートを追加してください。

## 設計上の方針

エラーは stderr に、指摘は stdout に出力します。指摘は並べ替えてから出力するので、同じ入力なら出力も安定します。設定ファイルはなく、すべてフラグで指定します。

## 変更履歴

- 0.1.0: 最初のリリース。

## pedir の使い方ガイド

この使い方ガイドでは、pedir をチェックサムとダイジェストに対して実行する方法を、一度だけ試す fnv1a map のチェックから、CI ジョブの 1 ステップとして組み込む方法まで説明します。

