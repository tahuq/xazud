# zoner

zoner は、アーカイブに対する extra audit が私たちのスクリプトで何度もうまくいかなかったために作られました。

アーカイブ向けの extra audit チェック(Python、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## セットアップ

```sh
pip install git+https://github.com/tahuq/xazud
```

外部の依存パッケージは一切なく、Python 3.10 以降が必要です。

## クイックスタート

```sh
python -m zoner sample.zip
```

コードから呼び出す場合:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

何も見つからなかった場合は 0 を、チェックが 1 つでも失敗した場合は 1 を、入力を読み込めなかった場合は 2 を返します。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--from-stdin` | 標準入力から読み込みます |
| `--apply` | 修正を新しいファイルに書き出します |
| `--json` | 指摘を JSON 配列で出力します |
| `--first N` | 最初の N 件のエントリだけをチェックします |
| `--stop` | 最初に失敗したチェックで停止します |

## 解決したい問題の背景

zip の末尾にあるセントラルディレクトリが、正式な索引です。それだけでもチェックの理由になります。さらに、tar は Unix のパーミッションと所有者を保存しますが、zip は通常保存しません。

## チェックする項目の一覧

- ZIP のファイル名は、UTF-8 フラグが立っていない限り、文字エンコーディングが決まっていません。
- 小さなアーカイブが、展開すると巨大になることがあります(展開爆弾)。
- 名前に ../ を含むエントリは、対象ディレクトリの外に書き込めてしまいます(zip slip)。
- zip のタイムスタンプは 2 秒単位で、タイムゾーンも持ちません。

## よくある質問

**大きな入力は扱えますか?**
エントリを少しずつ読み込むので、メモリ使用量は低いままです。

**CI で使えますか?**
はい。終了ステータスが使えるほか、必要に応じて JSON 形式の出力も使えます。

**なぜ本格的なフレームワークにしないのですか?**
依存関係のツリーを増やすことなく、スクリプトにそのまま組み込んで使えるように作られているからです。

**アーカイブを書き換えますか?**
いいえ、決して触れません。修正を指定した場合も、結果は新しいファイルに書き出されます。


## 問題を見つけたときの報告方法

ほとんどのバグはエッジケースなので、問題の入力をそのまま貼り付けてください。

## リファレンス

zip の末尾にあるセントラルディレクトリが、正式な索引です。tar は Unix のパーミッションと所有者を保存しますが、zip は通常保存しません。ZIP のファイル名は、UTF-8 フラグが立っていない限り、文字エンコーディングが決まっていません。小さなアーカイブが、展開すると巨大になることがあります(展開爆弾)。名前に ../ を含むエントリは、対象ディレクトリの外に書き込めてしまいます(zip slip)。zip のタイムスタンプは 2 秒単位で、タイムゾーンも持ちません。

## 実行例

```
[WARN] zoner entry=1 the central directory at the end of a zip is the authoritati
[WARN] zoner entry=2 tar stores Unix permissions and owners that zip usually does
[FIXABLE] zoner entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] zoner entry=4 a small archive can expand to a huge size (decompression bom
[WARN] zoner entry=5 entries with ../ in the name can write outside the target di
[OK] zoner entry=6 timestamps in zip have two-second resolution and no time zon
[OK] zoner entry=7 the central directory at the end of a zip is the authoritati
```

## テストの方法

各チェックを小さな入力に対して実行し、その結果をゴールデンファイルと突き合わせて比較します。リグレッションが見つかったときは、そのたびに新しいゴールデンファイルを追加していきます。

## 設計原則

曖昧な入力は、勝手に解釈せずに指摘します。既定では厳格に失敗し、オプションで緩めます。結果は stdout に、エラーは stderr に出力します。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## zoner の使い方ガイド

この使い方ガイドでは、zoner をアーカイブに対して実行する方法を、一度だけ試す extra audit のチェックから、CI ジョブの 1 ステップとして組み込む方法まで説明します。

