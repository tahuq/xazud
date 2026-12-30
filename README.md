# tidex

tidex は、金額を iso summary の観点で検証し、問題を安定した並べ替え可能な形式で報告します。

金額向けの iso summary チェック(Python、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## 問題の背景

このプロジェクトはエッジケースが軸です。例 1: 通貨ごとに補助単位が異なり、JPY にはなく、KWD には 3 桁あります。例 2: 通貨がデノミネーションされると、ISO 4217 のコードが変わります。

## セットアップ

```sh
pip install git+https://github.com/tahuq/xazud
```

依存パッケージはなく、Python 3.10 以降が必要です。

## クイックスタート

```sh
python -m tidex sample.money
```

コードから呼び出す場合:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

何も見つからなければ 0、チェックが失敗すれば 1、入力を読めなければ 2 を返します。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--apply` | 修正を新しいファイルに書き出す |
| `--json` | 指摘を JSON 配列で出力する |
| `--stop` | 最初に失敗したチェックで停止する |
| `--from-stdin` | 標準入力から読み込む |

## チェック項目

- 金額を 3 等分するときは、余った 1 セントをどこかに割り当てる必要があります。
- 浮動小数点演算では、ほとんどの小数のセントを正確に表せません。
- 丸めの規則(偶数丸めと四捨五入)によって、合計が変わります。

## よくある質問

**金額を書き換えますか?**
いいえ、決して触れません。修正を指定した場合も、結果は新しいファイルに書き出されます。

**大きな入力は扱えますか?**
金額を少しずつ読み込むので、メモリ使用量は低いままです。

**CI で使えますか?**
はい。終了ステータスに加えて、必要に応じて JSON も使えます。


## 非対応の事項

壊れた金額は自動では修復せず、一覧にして報告します。

## 問題の報告

ほとんどのバグはエッジケースなので、問題の入力をそのまま貼り付けてください。

## リファレンス

通貨ごとに補助単位が異なり、JPY にはなく、KWD には 3 桁あります。通貨がデノミネーションされると、ISO 4217 のコードが変わります。金額を 3 等分するときは、余った 1 セントをどこかに割り当てる必要があります。浮動小数点演算では、ほとんどの小数のセントを正確に表せません。丸めの規則(偶数丸めと四捨五入)によって、合計が変わります。$ のような記号は、多くの通貨で共用されています。

## 実行例

```
[WARN] tidex amount=1 currencies have different minor units: JPY has none, KWD has
[FIXABLE] tidex amount=2 ISO 4217 codes change when currencies are redenominated
[WARN] tidex amount=3 splitting an amount three ways must place the leftover cent 
[FIXABLE] tidex amount=4 floating-point arithmetic cannot represent most decimal cent
[WARN] tidex amount=5 rounding rules (half-even vs half-up) change totals
[WARN] tidex amount=6 a symbol like $ is shared by many currencies
```

## テストの方法

各チェックを小さな入力で実行し、結果をゴールデンファイルと比較します。リグレッションが出たら、新しいゴールデンファイルを追加します。

## 設計原則

結果の順序は安定しています。結果は stdout に、エラーは stderr に出力します。既定では厳格に失敗し、オプションで緩めます。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## 対象範囲

tidex が扱うのは、金額の iso summary だけです。形式の変換などそれ以外は他のツールに任せ、出力を小さく保ちます。
