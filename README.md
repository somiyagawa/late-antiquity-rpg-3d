# LATE ANTIQUTY RPG

司教アッダーとして古代末期のエジプトとメソポタミアを旅する、ブラウザで遊べる歴史冒険RPGです。街の人と話したり、名所や図版の解説を読んだりすると、知識ポイントが増えます。

[Vercelで遊ぶ](https://late-antiquity-rpg-3d.vercel.app/) · [GitHub Pagesで遊ぶ](https://somiyagawa.github.io/late-antiquity-rpg-3d/)

地図の街の絵を選ぶと、13都市の復元想像図を拡大し、各地の考古資料と推定の範囲を確認できます。論戦ではアッダーと対戦相手の創作肖像が表示されます。

旅の進行はブラウザに保存されます。続きから遊ぶときは、同じブラウザで前回と同じ公開先を開いてください。

## ローカルで遊ぶ

リポジトリのルートで次のコマンドを実行し、ブラウザで http://localhost:8000/ を開きます。

```sh
python3 -m http.server 8000 --directory public
```

## 配布版を更新する

単一HTML版を編集したら、以下のコマンドで公開用ファイルを生成します。変換時に元のHTMLをバイト単位で復元できることを検証します。

```sh
python3 scripts/build_release.py build mihr-rpg-3d.html
```

生成した `public/` と `build-manifest.json` をコミットし、`main` にプッシュすると、VercelとGitHub Pagesが更新されます。

クローンから単一HTML版を復元するには、次のコマンドで新しいファイルに書き出します。

```sh
python3 scripts/build_release.py restore mihr-rpg-3d.html
```
