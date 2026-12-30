# dagix

dagix は、XML ドキュメントに対する c14n summary が私たちのスクリプトで何度もうまくいかなかったために作られました。

XML ドキュメント向けの c14n summary チェック(TypeScript、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## セットアップ

```sh
npm install github:tahuq/xazud
```

外部の依存パッケージは一切なく、Node 20 以降が必要です。

## クイックスタート

```sh
npx dagix sample.xml
```

コードから呼び出す場合:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

何も見つからなかった場合は 0 を、チェックが 1 つでも失敗した場合は 1 を、入力を読み込めなかった場合は 2 を返します。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--stop` | 最初に失敗したチェックで停止します |
| `--no-output` | 終了ステータスだけを使います |
| `--json` | 指摘を JSON 配列で出力します |
| `--first N` | 最初の N 件の要素だけをチェックします |
| `--from-stdin` | 標準入力から読み込みます |

## 解決したい問題の背景

XML 宣言のエンコーディングは、実際のバイト列と一致している必要があります。それだけでもチェックの理由になります。さらに、要素間の空白は、意味を持つ場合と持たない場合があります。

## チェックする項目の一覧

- 属性の順序には意味がないため、正規形では並べ替えが必要です。
- パーサーが外部エンティティを解決すると、ローカルのファイルを読み取られることがあります(XXE)。
- 名前空間のプレフィックスは任意であり、名前空間を識別するのは URI だけです。
- CDATA セクションとエスケープされたテキストは、パース後は同じ内容になります。

## よくある質問

**CI で使えますか?**
はい。終了ステータスが使えるほか、必要に応じて JSON 形式の出力も使えます。

**大きな入力は扱えますか?**
要素を少しずつ読み込むので、メモリ使用量は低いままです。

**同じ入力なら同じ出力になりますか?**
はい。同じ入力であれば、出力はバイト単位で完全に一致します。

**なぜ本格的なフレームワークにしないのですか?**
依存関係のツリーを増やすことなく、スクリプトにそのまま組み込んで使えるように作られているからです。


## 問題を見つけたときの報告方法

問題が分かる最小の要素を添えて、Issue を作成してください。

## リファレンス

XML 宣言のエンコーディングは、実際のバイト列と一致している必要があります。要素間の空白は、意味を持つ場合と持たない場合があります。属性の順序には意味がないため、正規形では並べ替えが必要です。パーサーが外部エンティティを解決すると、ローカルのファイルを読み取られることがあります(XXE)。名前空間のプレフィックスは任意であり、名前空間を識別するのは URI だけです。CDATA セクションとエスケープされたテキストは、パース後は同じ内容になります。

## 実行例

```
[OK] dagix element=1 an XML declaration's encoding must match the actual bytes
[OK] dagix element=2 whitespace between elements may or may not be significant
[WARN] dagix element=3 attribute order is not significant, so canonical form needs 
[WARN] dagix element=4 external entities can read local files if the parser resolve
[OK] dagix element=5 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] dagix element=6 CDATA sections and escaped text are equivalent after parsing
```

## テストの方法

各チェックを小さな入力に対して実行し、その結果をゴールデンファイルと突き合わせて比較します。リグレッションが見つかったときは、そのたびに新しいゴールデンファイルを追加していきます。

## 設計原則

すべての設定は、コマンドラインオプションで行います。結果は stdout に、エラーは stderr に出力します。既定では厳格に失敗し、オプションで緩めます。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## dagix の使い方ガイド

この使い方ガイドでは、dagix をXML ドキュメントに対して実行する方法を、一度だけ試す c14n summary のチェックから、CI ジョブの 1 ステップとして組み込む方法まで説明します。

