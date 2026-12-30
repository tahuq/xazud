# hajik

画像メタデータの xmp diff が本番で気づかれないまま失敗するのではなく、CI ではっきり失敗してほしいときは、hajik を使ってください。

画像メタデータ向けの xmp diff チェック(Python、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## 問題の背景

EXIF の日時は、オフセットのタグがない限りタイムゾーンを持ちません。それだけでもチェックの理由になります。さらに、EXIF の GPS 座標は、度・分・秒の有理数で表されます。

## クイックスタート

```sh
python -m hajik sample.exif
```

コードから呼び出す場合:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

何も見つからなければ 0、チェックが失敗すれば 1、入力を読めなければ 2 を返します。

## チェック項目

- EXIF の向き情報があるため、保存されたピクセルは表示と比べて回転していることがあります。
- XMP と IPTC が、同じ項目に食い違う値を持つことがあります。
- リサイズ用のツールは、メタデータを黙って捨てることがよくあります。
- 画像を共有すると、メタデータから位置情報や端末の詳細が漏れることがあります。

## セットアップ

```sh
pip install git+https://github.com/tahuq/xazud
```

依存パッケージはなく、Python 3.10 以降が必要です。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--no-output` | 終了ステータスだけを使う |
| `--apply` | 修正を新しいファイルに書き出す |
| `--stop` | 最初に失敗したチェックで停止する |
| `--first N` | 最初の N 件のタグだけをチェックする |

## 非対応の事項

壊れたタグは自動では修復せず、一覧にして報告します。

## 問題の報告

ほとんどのバグはエッジケースなので、問題の入力をそのまま貼り付けてください。

## リファレンス

EXIF の日時は、オフセットのタグがない限りタイムゾーンを持ちません。EXIF の GPS 座標は、度・分・秒の有理数で表されます。EXIF の向き情報があるため、保存されたピクセルは表示と比べて回転していることがあります。XMP と IPTC が、同じ項目に食い違う値を持つことがあります。リサイズ用のツールは、メタデータを黙って捨てることがよくあります。画像を共有すると、メタデータから位置情報や端末の詳細が漏れることがあります。

## 実行例

```
[OK] hajik tag=1 EXIF date-times have no time zone unless the offset tags are
[WARN] hajik tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] hajik tag=3 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] hajik tag=4 XMP and IPTC can hold conflicting values for the same field
[OK] hajik tag=5 resizing tools often drop metadata silently
[OK] hajik tag=6 metadata can leak location and device details when images ar
```

## テストの方法

各チェックを小さな入力で実行し、結果をゴールデンファイルと比較します。リグレッションが出たら、新しいゴールデンファイルを追加します。

## 設計原則

既定では厳格に失敗し、オプションで緩めます。結果の順序は安定しています。曖昧な入力は、解釈せずに指摘します。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## 対象範囲

hajik が扱うのは、画像メタデータの xmp diff だけです。形式の変換などそれ以外は他のツールに任せ、出力を小さく保ちます。

## 開発状況

まだ若いプロジェクトですが、日々使われています。各リリースのノートはリリースページに載せ、変更履歴ファイルにも同じ内容を記載しています。
