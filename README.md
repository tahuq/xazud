# rajam

rajam は、CSV ファイルの header trace のための小さな Python 製ツールで、入力を読み込み、見つかったものを報告し、分かりやすいステータスコードで終了します。

rajam: header trace のための小型のCSVユーティリティ(Python)


## リンク

- [リリース](https://github.com/tahuq/xazud/releases)と[Wiki](https://github.com/tahuq/xazud/wiki)

## インストール

```sh
pip install git+https://github.com/tahuq/xazud
```

実行時に必要な依存パッケージはありません。Python 3.10 以降で動作確認を行っています。

## 使い方

```sh
python -m rajam input.csv
```

コードから呼び出す場合:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

終了ステータスは、すべての行が通れば 0、確認が必要なものがあれば 1、入力が不正であれば 2 になります。

## オプション

| フラグ | 動作 |
|---|---|
| `--report json` | 指摘を 1 行に 1 つの JSON オブジェクトとして出力します |
| `--quiet` | 何も出力せず、終了コードだけを設定します |
| `--max N` | N 件の行で停止します |
| `--strict` | すべてを集めず、最初の問題で失敗にします |
| `--fix` | 修正済みのコピーを入力の隣に書き出します |

## このツールがある理由

このツールがあるのは、次の理由からです。末尾に空の列があると、行ごとのフィールドの数が変わってしまいます。これに関連する落とし穴もあります。数字に見える ID は、表計算ソフトで開くと、先頭のゼロが失われてしまいます。

## 対応しているエッジケースの一覧

- ファイルを連結すると、改行コードが混在します。
- Excel は BOM を付けるうえ、ロケールによってはセミコロンを区切りに使います。
- RFC 4180 は緩く守られる程度で、フィールド内の引用符付き改行もよくあります。

## FAQ

**CSV ファイルを書き換えますか?**
`--fix` を指定したときだけです。その場合も新しいファイルを書き出し、入力をその場で書き換えることはありません。

**非常に大きな入力はどうなりますか?**
形式が許す範囲で行をストリーム処理するので、メモリ使用量はほぼ一定に保たれます。


## コントリビュートの方法

テストケースが付いた小さなプルリクエストを、いつでも歓迎します。

## 背景となる事情

末尾に空の列があると、行ごとのフィールドの数が変わってしまいます。数字に見える ID は、表計算ソフトで開くと、先頭のゼロが失われてしまいます。ファイルを連結すると、改行コードが混在します。Excel は BOM を付けるうえ、ロケールによってはセミコロンを区切りに使います。RFC 4180 は緩く守られる程度で、フィールド内の引用符付き改行もよくあります。ヘッダー名は、大文字小文字、空白、句読点の違いだけで別の名前になっていることがよくあります。

## レポート例

```
rajam: row 1: fix - empty trailing columns change the field count per row
rajam: row 2: warn - numeric-looking IDs lose leading zeros when opened in spread
rajam: row 3: warn - mixed line endings appear when files are concatenated
rajam: row 4: fix - Excel adds a BOM and may use semicolons in some locales
rajam: row 5: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
rajam: row 6: warn - header names often differ only in case, spaces or punctuatio
rajam: row 7: warn - empty trailing columns change the field count per row
rajam: row 8: fix - numeric-looking IDs lose leading zeros when opened in spread
rajam: row 9: warn - mixed line endings appear when files are concatenated
```

## テストの進め方

テストスイートは、上に挙げた各エッジケースを main.py のエントリポイントに通し、レポートを保存済みの期待値とバイト単位で比較します。バグを修正するたびに、フィクスチャと期待レポートを追加してください。

## 設計上の方針

設定ファイルはなく、すべてフラグで指定します。既定の動作は厳格で、フラグで緩められます。指摘は並べ替えてから出力するので、同じ入力なら出力も安定します。

## 変更履歴

- 0.1.0: 最初のリリース。

## rajam の使い方ガイド

この使い方ガイドでは、rajam をCSV ファイルに対して実行する方法を、一度だけ試す header trace のチェックから、CI ジョブの 1 ステップとして組み込む方法まで説明します。

